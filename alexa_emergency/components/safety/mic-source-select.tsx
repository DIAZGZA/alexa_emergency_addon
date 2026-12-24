/*
 * Lets you choose whether the Guardián listens through the browser's own
 * microphone or through an ESP32 served by the add-on. Hidden when no ESP32 is
 * configured. The choice is saved in localStorage and read when capture starts.
 */
"use client"

import { useEffect, useState, useSyncExternalStore } from "react"

import { micSourceStore } from "@/lib/audio/mic-source"

type MicOption = { index: number; name: string }

const LABELS: Record<string, { label: string; local: string }> = {
  es: { label: "Fuente de audio", local: "Micrófono local" },
  en: { label: "Audio source", local: "Local microphone" },
}

export function MicSourceSelect({
  language,
  disabled,
}: {
  language: string
  disabled?: boolean
}) {
  const value = useSyncExternalStore(
    micSourceStore.subscribe,
    micSourceStore.read,
    micSourceStore.readOnServer
  )
  const [mics, setMics] = useState<MicOption[]>([])

  useEffect(() => {
    let active = true
    fetch(new URL("api/mic-sources", window.location.href).toString())
      .then((r) => r.json())
      .then((d) => {
        if (active) setMics(Array.isArray(d.mics) ? d.mics : [])
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  if (mics.length === 0) return null
  const t = LABELS[language === "es" ? "es" : "en"]

  return (
    <label className="grid gap-1 text-sm text-[#a7adb2]">
      <span>{t.label}</span>
      <select
        className="h-10 rounded-lg border border-[#2b3c53] bg-[#0f1b2a] px-3 text-[#e8eefc] disabled:opacity-50"
        value={value}
        disabled={disabled}
        onChange={(e) => micSourceStore.write(e.target.value)}
      >
        <option value="local">{t.local}</option>
        {mics.map((m) => (
          <option key={m.index} value={`esp32:${m.index}`}>
            {m.name}
          </option>
        ))}
      </select>
    </label>
  )
}
