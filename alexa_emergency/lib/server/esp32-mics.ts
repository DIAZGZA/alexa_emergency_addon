/*
 * Reads the ESP32 microphone list from the add-on options (/data/options.json).
 * Admin-configured only; the browser never passes a URL, so the proxy cannot be
 * used for arbitrary requests (no SSRF).
 */
import { promises as fs } from "fs"

export type Esp32Mic = { name: string; url: string }

export async function readEsp32Mics(): Promise<Esp32Mic[]> {
  try {
    const raw = await fs.readFile("/data/options.json", "utf-8")
    const data = JSON.parse(raw)
    const list = Array.isArray(data?.esp32_mics) ? data.esp32_mics : []
    return list
      .filter((m: unknown): m is Esp32Mic => {
        return (
          typeof m === "object" &&
          m !== null &&
          typeof (m as Esp32Mic).url === "string" &&
          (m as Esp32Mic).url.length > 0
        )
      })
      .map((m: Esp32Mic, i: number) => ({
        name: m.name || `ESP32 ${i + 1}`,
        url: m.url,
      }))
  } catch {
    return []
  }
}
