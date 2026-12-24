/*
 * Typed access to the server's environment variables. The "server-only"
 * import makes the build fail if this module is ever imported by client code.
 */
import "server-only"

import { checkEnvironment, type EnvReport } from "./env-checks"

/** Presence and shape of every variable. Contains no values, so it is safe to return to any caller. */
export function getEnvReport(): EnvReport {
  return checkEnvironment(process.env)
}

export function getSttProvider(): "groq" | "none" {
  return process.env.STT_PROVIDER === "none" ? "none" : "groq"
}

export function getClassifierProvider(): "anthropic" | "rules" | "ollama" {
  const provider = process.env.CLASSIFIER_PROVIDER
  if (provider === "rules") return "rules"
  if (provider === "ollama" || provider === "local") return "ollama"
  return "anthropic"
}

/**
 * Local classifier (Ollama) settings. Defaults are generic; set OLLAMA_BASE_URL
 * to your own machine (e.g. http://192.168.1.10:11434) and OLLAMA_MODEL to a
 * model you have pulled. Nothing leaves the local network with this provider.
 */
export function getOllamaConfig(): { baseUrl: string; model: string } {
  const baseUrl = (
    process.env.OLLAMA_BASE_URL || "http://homeassistant.local:11434"
  ).replace(/\/+$/, "")
  const model = process.env.OLLAMA_MODEL || "llama3.2"
  return { baseUrl, model }
}

/** Whether to announce the emergency out loud in the home via Home Assistant (e.g. an Amazon Echo). */
export function announceEnabled(): boolean {
  return process.env.ECHO_ANNOUNCE === "true" && Boolean(process.env.SUPERVISOR_TOKEN)
}

/** Home Assistant announcement settings (used when ECHO_ANNOUNCE is on). */
export function getAnnounceConfig(): {
  service: string
  targets: string[]
  message: string
} {
  return {
    service: process.env.HA_ANNOUNCE_SERVICE || "notify.alexa_media",
    targets: (process.env.HA_ANNOUNCE_TARGET || "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
    message:
      process.env.HA_ANNOUNCE_MESSAGE ||
      "Atención. Se ha detectado una posible emergencia en casa. Comprueba el aviso.",
  }
}

/** Throws a clear error naming the variable, instead of a confusing provider error later. */
export function requireEnv(
  name:
    | "ANTHROPIC_API_KEY"
    | "GROQ_API_KEY"
    | "ACK_TOKEN_SECRET"
    | "CRON_SECRET"
    | "TELEGRAM_WEBHOOK_SECRET"
    | "SUPABASE_URL"
    | "SUPABASE_SERVICE_ROLE_KEY"
): string {
  const value = process.env[name]
  if (!value)
    throw new Error(
      `${name} is not set. Add it to .env.local (or Vercel) and restart.`
    )
  return value
}
