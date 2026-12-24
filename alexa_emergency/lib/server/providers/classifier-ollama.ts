/*
 * Local classifier using Ollama on the user's own machine (for example the
 * "vm101" at home). Same prompt and output as the Anthropic classifier, but
 * nothing leaves the local network: set CLASSIFIER_PROVIDER=ollama and point
 * OLLAMA_BASE_URL at your Ollama (e.g. http://192.168.1.10:11434), with
 * OLLAMA_MODEL set to a model you have pulled (e.g. qwen2.5:7b, llama3.2).
 */
import "server-only"

import { getOllamaConfig } from "@/lib/server/env"

import {
  ANSWER_JSON_SCHEMA,
  ModelAnswerSchema,
  SYSTEM_PROMPT,
  toClassification,
  userMessage,
} from "./classifier-shared"
import type { IncidentClassifier } from "./incident-classifier"

// Local models can be slower than a cloud API, so a longer timeout than Anthropic.
const TIMEOUT_MS = 20_000

export function createOllamaClassifier(): IncidentClassifier {
  return {
    async classify({ transcript, trigger }) {
      const { baseUrl, model } = getOllamaConfig()
      const response = await fetch(`${baseUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          stream: false,
          format: ANSWER_JSON_SCHEMA, // Ollama structured output
          options: { temperature: 0 },
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: userMessage(transcript, trigger) },
          ],
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (!response.ok)
        throw new Error(
          `Ollama classification failed with status ${response.status}`
        )

      const body = (await response.json()) as { message?: { content?: string } }
      const content = body.message?.content
      if (!content) throw new Error("Ollama returned no content")

      const answer = ModelAnswerSchema.parse(JSON.parse(content))
      console.info("classifier (ollama) ok", { model })
      return toClassification(answer, transcript, "ollama")
    },
  }
}
