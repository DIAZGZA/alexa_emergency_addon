/*
 * Reads a raw PCM stream (S16LE mono, 16 kHz) served by an ESP32 microphone
 * (ESPHome `microphone_http_stream`) through the add-on's same-origin proxy,
 * and emits Float32Array chunks through the same callback as startMicrophone.
 * Lets the Guardián listen through an ESP32 instead of the browser mic.
 */
import { CHUNK_MS, TARGET_SAMPLE_RATE } from "./audio-settings"
import type { MicrophoneSession } from "./microphone"

export async function startEsp32Microphone(
  proxyUrl: string,
  onChunk: (chunk: Float32Array) => void
): Promise<MicrophoneSession> {
  const resp = await fetch(proxyUrl, { cache: "no-store" })
  if (!resp.ok || !resp.body) {
    throw new Error(`ESP32 stream HTTP ${resp.status}`)
  }
  const sampleRate =
    Number(resp.headers.get("X-Audio-Sample-Rate")) || TARGET_SAMPLE_RATE
  const chunkSamples = Math.round((sampleRate * CHUNK_MS) / 1000)

  const reader = resp.body.getReader()
  let stopped = false
  let leftover = new Uint8Array(0)
  const pending = new Float32Array(chunkSamples)
  let have = 0

  const pump = async () => {
    try {
      while (!stopped) {
        const { done, value } = await reader.read()
        if (done) break
        if (!value || value.length === 0) continue

        let bytes = value
        if (leftover.length) {
          const merged = new Uint8Array(leftover.length + bytes.length)
          merged.set(leftover)
          merged.set(bytes, leftover.length)
          bytes = merged
          leftover = new Uint8Array(0)
        }
        const usable = bytes.length - (bytes.length % 2)
        const view = new DataView(bytes.buffer, bytes.byteOffset, usable)
        for (let i = 0; i < usable; i += 2) {
          pending[have++] = view.getInt16(i, true) / 32768
          if (have === chunkSamples) {
            onChunk(pending.slice(0, chunkSamples))
            have = 0
          }
        }
        if (usable < bytes.length) leftover = bytes.slice(usable)
      }
    } catch {
      // Stream aborted or ended: nothing to do, stop() handles teardown.
    }
  }
  void pump()

  return {
    sampleRate,
    stop: () => {
      stopped = true
      try {
        void reader.cancel()
      } catch {
        // already closed
      }
    },
  }
}
