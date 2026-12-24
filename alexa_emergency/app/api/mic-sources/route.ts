/*
 * GET /api/mic-sources: the ESP32 microphones configured in the add-on options,
 * for the audio-source selector. Returns names and indices only (no URLs).
 */
import { readEsp32Mics } from "@/lib/server/esp32-mics"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET() {
  const mics = await readEsp32Mics()
  return Response.json({
    mics: mics.map((m, index) => ({ index, name: m.name })),
  })
}
