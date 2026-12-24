/*
 * Announces the emergency out loud in the home through Home Assistant — for
 * example on an Amazon Echo via the "Alexa Media Player" integration. The Echo
 * CANNOT be the microphone (Amazon does not allow it), but it can speak the
 * alert. The add-on calls a Home Assistant service through the Supervisor proxy
 * using SUPERVISOR_TOKEN, so no extra credentials are needed.
 *
 * Enable with ECHO_ANNOUNCE=true and set HA_ANNOUNCE_SERVICE (default
 * notify.alexa_media), HA_ANNOUNCE_TARGET (your Echo name/entity, comma list)
 * and optionally HA_ANNOUNCE_MESSAGE.
 */
import "server-only"

import { announceEnabled, getAnnounceConfig } from "./env"

const SUPERVISOR_CORE = "http://supervisor/core"
const TIMEOUT_MS = 8000

/** Whether announcing is switched on and reachable (needs the Supervisor token). */
export function announceConfigured(): boolean {
  return announceEnabled()
}

/** Calls the configured Home Assistant service so the Echo (or any speaker) says the alert. */
export async function announceIncident(): Promise<void> {
  const token = process.env.SUPERVISOR_TOKEN
  if (!token) return
  const { service, targets, message } = getAnnounceConfig()
  const dot = service.indexOf(".")
  if (dot <= 0)
    throw new Error(`HA_ANNOUNCE_SERVICE inválido (usa dominio.servicio): ${service}`)
  const domain = service.slice(0, dot)
  const name = service.slice(dot + 1)

  // Si no se indican objetivos, se autodescubren los Echo (media_player de Alexa) activos.
  const chosen = targets.length ? targets : await discoverAlexaTargets()

  const body: Record<string, unknown> = {
    message,
    // Alexa Media Player: habla el aviso en el Echo. Sin objetivos, a todos.
    data: chosen.length ? { type: "announce" } : { type: "announce", method: "all" },
  }
  if (chosen.length) body.target = chosen

  const response = await fetch(`${SUPERVISOR_CORE}/api/services/${domain}/${name}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok)
    throw new Error(`Home Assistant ${service} falló: HTTP ${response.status}`)
}

type HaState = {
  entity_id: string
  state: string
  attributes?: { friendly_name?: string }
}

/** Looks up the Echo / Alexa media_player entities in Home Assistant (skipping unavailable ones). */
export async function listMediaPlayers(
  onlyAlexa = true
): Promise<{ entityId: string; name: string; state: string; alexa: boolean }[]> {
  const token = process.env.SUPERVISOR_TOKEN
  if (!token) return []
  const response = await fetch(`${SUPERVISOR_CORE}/api/states`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) return []
  const states = (await response.json()) as HaState[]
  return states
    .filter((s) => s.entity_id.startsWith("media_player."))
    .map((s) => {
      const name = s.attributes?.friendly_name || s.entity_id
      const alexa = /alexa|echo|dot|spot/i.test(`${s.entity_id} ${name}`)
      return { entityId: s.entity_id, name, state: s.state, alexa }
    })
    .filter((m) => (onlyAlexa ? m.alexa : true))
}

/** The friendly names of the active Alexa media players, for notify.alexa_media. */
async function discoverAlexaTargets(): Promise<string[]> {
  const players = await listMediaPlayers(true)
  return players.filter((m) => m.state !== "unavailable").map((m) => m.name)
}
