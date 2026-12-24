/*
 * GET /api/mic-stream?i=<index>: relays the raw PCM audio of a configured ESP32
 * microphone through the add-on's own origin, so the browser (over https) can
 * read it without mixed-content blocking. The URL comes from admin options, not
 * from the client, so this cannot be used to reach arbitrary hosts.
 */
import { readEsp32Mics } from "@/lib/server/esp32-mics"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET(request: Request) {
  const index = Number(new URL(request.url).searchParams.get("i") || "0")
  const mics = await readEsp32Mics()
  const mic = mics[index]
  if (!mic?.url) {
    return new Response("ESP32 microphone not configured", { status: 404 })
  }

  let upstream: Response
  try {
    upstream = await fetch(mic.url, { cache: "no-store" })
  } catch (error) {
    return new Response(`ESP32 not reachable: ${String(error)}`, { status: 502 })
  }
  if (!upstream.ok || !upstream.body) {
    return new Response(`ESP32 stream error ${upstream.status}`, { status: 502 })
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "application/octet-stream",
      "X-Audio-Sample-Rate":
        upstream.headers.get("X-Audio-Sample-Rate") || "16000",
      "X-Audio-Channels": upstream.headers.get("X-Audio-Channels") || "1",
      "Cache-Control": "no-store",
    },
  })
}
