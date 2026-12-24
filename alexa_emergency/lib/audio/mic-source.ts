/*
 * Which microphone the Guardián listens through: the browser's own mic
 * ("local") or an ESP32 served by the add-on ("esp32:<index>"). Persisted in
 * localStorage so the choice survives reloads.
 */
import { createStoredValue } from "@/lib/client/stored-value"

const KEY = "guardian.micSource"

export const micSourceStore = createStoredValue<string>(
  KEY,
  "local",
  (value): value is string => value === "local" || /^esp32:\d+$/.test(value)
)

export type MicSource = { type: "local" } | { type: "esp32"; index: number }

export function parseMicSource(value: string): MicSource {
  if (value.startsWith("esp32:")) {
    return { type: "esp32", index: Number(value.slice("esp32:".length)) }
  }
  return { type: "local" }
}
