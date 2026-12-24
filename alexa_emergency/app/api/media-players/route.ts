/*
 * GET /api/media-players: the media_player entities Home Assistant exposes,
 * so you can check which Echo (Alexa) devices the add-on will announce on.
 * Pass ?all=1 to include non-Alexa players too.
 */
import { listMediaPlayers } from "@/lib/server/announce-homeassistant"

export async function GET(request: Request) {
  const all = new URL(request.url).searchParams.get("all") === "1"
  const players = await listMediaPlayers(!all)
  return Response.json({ players })
}
