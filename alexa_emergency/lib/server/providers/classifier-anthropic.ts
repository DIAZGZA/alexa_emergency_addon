/*
 * Classifies a transcript with Claude Haiku 4.5 using structured output
 * (incident type, confidence, supporting quote). Keyword rules cannot tell a
 * person saying "help me" from the TV; a small model can, at roughly $0.002
 * per check. The prompt, schema and result rules are shared with the local
 * (Ollama) classifier in classifier-shared.ts.
 */
import "server-only"

import Anthropic from "@anthropic-ai/sdk"
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod"

import { requireEnv } from "@/lib/server/env"

import {
  ModelAnswerSchema,
  SYSTEM_PROMPT,
  toClassification,
  userMessage,
} from "./classifier-shared"
import type { IncidentClassifier } from "./incident-classifier"

const MODEL = "claude-haiku-4-5"
const TIMEOUT_MS = 8000

let client: Anthropic | null = null
function getClient(): Anthropic {
  client ??= new Anthropic({
    apiKey: requireEnv("ANTHROPIC_API_KEY"),
    timeout: TIMEOUT_MS,
    maxRetries: 1,
  })
  return client
}

/** `anthropic` can be injected for tests; the app uses the shared client. */
export function createAnthropicClassifier(
  anthropic?: Anthropic
): IncidentClassifier {
  return {
    async classify({ transcript, trigger }) {
      const response = await (anthropic ?? getClient()).messages.parse({
        model: MODEL,
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: userMessage(transcript, trigger) }],
        output_config: { format: zodOutputFormat(ModelAnswerSchema) },
      })

      const answer = response.parsed_output
      if (!answer)
        throw new Error(
          `No structured answer from the model (stop_reason: ${response.stop_reason})`
        )
      console.info("classifier usage", {
        input: response.usage.input_tokens,
        output: response.usage.output_tokens,
      })

      return toClassification(answer, transcript, "anthropic")
    },
  }
}
