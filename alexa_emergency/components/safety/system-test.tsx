"use client"

/*
 * The "Test the system" card. Shows each check (microphone, voice,
 * recognition, contacts) with its result and a hint when something fails.
 * The checks run in useSafetyMonitor().runTest.
 */
import { useState } from "react"
import {
  AlertTriangle,
  Check,
  Circle,
  FlaskConical,
  Loader2,
  Minus,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import type {
  SystemTest,
  TestStep,
  TestStepId,
} from "@/hooks/use-safety-monitor"
import type { Language } from "@/lib/safety/types"
import { uiText } from "@/lib/ui/strings"

export function SystemTestCard({
  test,
  language,
  disabled,
  onRun,
  onClose,
}: {
  test: SystemTest | null
  language: Language
  /** A real alert is in progress: no test now. */
  disabled: boolean
  onRun: (options: { withContacts: boolean }) => void
  onClose: () => void
}) {
  const [withContacts, setWithContacts] = useState(true)
  const t = uiText(language)
  const stepLabels = t.test.steps

  return (
    <section
      className="grid gap-3 rounded-2xl border border-[#263d54] bg-[#0e1b2a] p-5"
      aria-label="Test the system"
    >
      <div className="flex items-center gap-2">
        <FlaskConical size={18} className="text-[#72def2]" />
        <h2 className="m-0 text-base font-semibold">{t.test.title}</h2>
      </div>

      {!test ? (
        <>
          <p className="m-0 text-sm text-[#a7adb2]">{t.test.intro}</p>
          <label className="flex items-start gap-2 text-sm text-[#d4e0ec]">
            <input
              className="mt-1"
              type="checkbox"
              checked={withContacts}
              onChange={(event) => setWithContacts(event.target.checked)}
            />
            <span>
              {t.test.alsoContactsBefore}
              <b>{t.test.alsoContactsBold}</b>
              {t.test.alsoContactsAfter}
            </span>
          </label>
          <Button
            className="h-11 bg-[#00c8f4] text-[#06131c] hover:bg-[#59ddf5]"
            disabled={disabled}
            onClick={() => onRun({ withContacts })}
          >
            {t.test.run}
          </Button>
          {disabled && (
            <p className="m-0 text-xs text-[#e2b78e]">{t.test.busy}</p>
          )}
        </>
      ) : (
        <>
          <ol className="m-0 grid list-none gap-2 p-0">
            {(Object.keys(stepLabels) as TestStepId[]).map((id) => (
              <li className="flex gap-3" key={id}>
                <StepIcon status={test.steps[id].status} />
                <span className="grid min-w-0 gap-0.5">
                  <span className="text-sm text-[#e8eef5]">
                    {stepLabels[id]}
                  </span>
                  {test.steps[id].note && (
                    <span className="text-xs text-[#a7adb2]">
                      {test.steps[id].note}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ol>
          <div className="flex gap-2">
            {!test.running && (
              <Button
                className="bg-[#00c8f4] text-[#06131c] hover:bg-[#59ddf5]"
                disabled={disabled}
                onClick={() => onRun({ withContacts })}
              >
                {t.test.runAgain}
              </Button>
            )}
            <Button
              className="border-[#263c53] bg-[#101e2d] text-[#d4e0ec] hover:bg-[#14283b]"
              variant="outline"
              onClick={onClose}
            >
              {test.running ? t.test.stop : t.close}
            </Button>
          </div>
        </>
      )}
    </section>
  )
}

function StepIcon({ status }: { status: TestStep["status"] }) {
  const common = "mt-0.5 shrink-0"
  switch (status) {
    case "ok":
      return (
        <Check
          size={18}
          className={`${common} text-[#8fd0a6]`}
          aria-label="Passed"
        />
      )
    case "failed":
      return (
        <X
          size={18}
          className={`${common} text-[#f08f8f]`}
          aria-label="Failed"
        />
      )
    case "warn":
      return (
        <AlertTriangle
          size={18}
          className={`${common} text-[#e2b78e]`}
          aria-label="Needs attention"
        />
      )
    case "running":
      return (
        <Loader2
          size={18}
          className={`${common} animate-spin text-[#72def2]`}
          aria-label="Running"
        />
      )
    case "skipped":
      return (
        <Minus
          size={18}
          className={`${common} text-[#5f7184]`}
          aria-label="Skipped"
        />
      )
    default:
      return (
        <Circle
          size={18}
          className={`${common} text-[#3a4f64]`}
          aria-label="Waiting"
        />
      )
  }
}
