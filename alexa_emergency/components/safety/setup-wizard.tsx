"use client"

/*
 * First-run setup, also opened from Settings: language,
 * sensitivity per incident, how cautious the AI check is, contacts, and a
 * summary. Answers are stored in the browser (lib/client/monitor-settings.ts)
 * and applied by lib/safety/profile.ts.
 */
import { useState, type ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react"

import { ContactsPanel } from "@/components/safety/contacts-panel"
import { Button } from "@/components/ui/button"
import type { ContactView } from "@/lib/client/safety-api"
import { INCIDENTS } from "@/lib/safety/incidents"
import type {
  Carefulness,
  MonitorProfile,
  Sensitivity,
} from "@/lib/safety/profile"
import { LANGUAGES, languagePack } from "@/lib/safety/languages"
import type { Language } from "@/lib/safety/types"
import { uiText } from "@/lib/ui/strings"

type Props = {
  language: Language
  profile: MonitorProfile
  /** Setup was opened from Settings (not the first run): it can be closed without changes. */
  canClose: boolean
  onSave: (result: {
    language: Language
    profile: MonitorProfile
    /** Start monitoring with "Test the system" straight away. */
    runTest?: boolean
  }) => void
  onClose: () => void
}

export function SetupWizard({
  language,
  profile,
  canClose,
  onSave,
  onClose,
}: Props) {
  const [step, setStep] = useState(0)
  const [lang, setLang] = useState<Language>(language)
  const [answers, setAnswers] = useState<MonitorProfile>(profile)
  const [contacts, setContacts] = useState<ContactView[]>([])
  const t = uiText(lang)
  const sensitivityLabels: Record<Sensitivity, string> = {
    off: t.setup.watch.off,
    normal: t.setup.watch.normal,
    high: t.setup.watch.high,
  }
  const carefulnessOptions: { value: Carefulness; title: string; body: string }[] =
    [
      { value: "always-ask", ...t.setup.carefulness.alwaysAsk },
      { value: "balanced", ...t.setup.carefulness.balanced },
      { value: "only-when-sure", ...t.setup.carefulness.onlyWhenSure },
    ]

  const setSensitivity = (
    id: keyof MonitorProfile["incidents"],
    value: Sensitivity
  ) =>
    setAnswers((current) => ({
      ...current,
      incidents: { ...current.incidents, [id]: value },
    }))

  const finish = (runTest = false) =>
    onSave({
      language: lang,
      profile: answers,
      runTest,
    })
  const watched = INCIDENTS.filter(
    (incident) => answers.incidents[incident.id] !== "off"
  )
  const connected = contacts.filter((contact) => contact.connected).length

  return (
    <main className="min-h-dvh bg-[#0b1421] px-4 py-8 text-[#f3f6fa]">
      <div className="mx-auto grid max-w-xl gap-6">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-[#48d4f2]" size={24} />
            <span className="text-lg font-semibold">{t.appName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              className="rounded-md px-2 py-1.5 text-sm text-[#a8bacb] no-underline hover:bg-[#14283b] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00c8f4]"
              href="/"
            >
              {t.returnHome}
            </Link>
            {canClose && (
              <Button
                className="text-[#a8bacb] hover:bg-[#14283b] hover:text-white"
                variant="ghost"
                size="sm"
                onClick={onClose}
              >
                {t.close}
              </Button>
            )}
          </div>
        </header>

        <ol
          className="m-0 flex list-none gap-1.5 p-0"
          aria-label="Setup progress"
        >
          {t.setup.steps.map((name, index) => (
            <li
              className="grid flex-1 gap-1"
              key={name}
              aria-current={index === step ? "step" : undefined}
            >
              <span
                className={`h-1 rounded-full ${index <= step ? "bg-[#00c8f4]" : "bg-[#23354a]"}`}
              />
              <span
                className={`text-[11px] ${index === step ? "text-[#d4e0ec]" : "text-[#6f8093]"}`}
              >
                {name}
              </span>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <Step title={t.setup.device.title} intro={t.setup.device.intro}>
            <div className="grid grid-cols-2 gap-2">
              {LANGUAGES.map((value) => (
                <Choice
                  key={value}
                  selected={lang === value}
                  onClick={() => setLang(value)}
                >
                  {languagePack(value).nativeName}
                </Choice>
              ))}
            </div>
            <Nav next={{ label: t.next, onClick: () => setStep(1) }} />
          </Step>
        )}

        {step === 1 && (
          <Step title={t.setup.watch.title} intro={t.setup.watch.intro}>
            <ul className="m-0 grid list-none gap-2 p-0">
              {INCIDENTS.map((incident) => (
                <li
                  className="grid gap-2 rounded-lg border border-[#23354a] bg-[#0b1624] p-3"
                  key={incident.id}
                >
                  <span className="grid gap-0.5">
                    <span className="text-sm font-medium text-[#e8eef5]">
                      {t.incidents[incident.id].label}
                    </span>
                    <span className="text-xs text-[#9baabc]">
                      {t.incidents[incident.id].description}
                    </span>
                  </span>
                  <div
                    className="grid grid-cols-3 gap-1 rounded-lg bg-[#091523] p-1"
                    role="radiogroup"
                    aria-label={t.incidents[incident.id].label}
                  >
                    {(["off", "normal", "high"] as const).map((value) => (
                      <button
                        className={`rounded-md py-1.5 text-xs ${answers.incidents[incident.id] === value ? "bg-[#16334a] font-semibold text-[#72def2]" : "text-[#8fa2b6] hover:text-[#d6e2ee]"}`}
                        role="radio"
                        aria-checked={answers.incidents[incident.id] === value}
                        key={value}
                        onClick={() => setSensitivity(incident.id, value)}
                      >
                        {sensitivityLabels[value]}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            {answers.incidents.fall === "high" && (
              <p className="m-0 text-xs text-[#a8bacb]">
                {t.setup.watch.fallHighNote}
              </p>
            )}
            <Nav
              back={() => setStep(0)}
              backLabel={t.back}
              next={{
                label: t.next,
                disabled: watched.length === 0,
                onClick: () => setStep(2),
              }}
            />
          </Step>
        )}

        {step === 2 && (
          <Step title={t.setup.alerts.title} intro={t.setup.alerts.intro}>
            <div
              className="grid gap-2"
              role="radiogroup"
              aria-label={t.setup.alerts.title}
            >
              {carefulnessOptions.map((option) => (
                <Choice
                  key={option.value}
                  selected={answers.carefulness === option.value}
                  onClick={() =>
                    setAnswers((current) => ({
                      ...current,
                      carefulness: option.value,
                    }))
                  }
                >
                  <span className="grid gap-0.5 text-left">
                    <span className="text-sm font-semibold">
                      {option.title}
                    </span>
                    <span className="text-xs font-normal text-[#9baabc]">
                      {option.body}
                    </span>
                  </span>
                </Choice>
              ))}
            </div>
            <Nav
              back={() => setStep(1)}
              backLabel={t.back}
              next={{ label: t.next, onClick: () => setStep(3) }}
            />
          </Step>
        )}

        {step === 3 && (
          <Step title={t.setup.contacts.title} intro={t.setup.contacts.intro}>
            <ContactsPanel language={lang} onChange={setContacts} />
            <Nav
              back={() => setStep(2)}
              backLabel={t.back}
              next={{ label: t.next, onClick: () => setStep(4) }}
            />
          </Step>
        )}

        {step === 4 && (
          <Step title={t.setup.done.title} intro={t.setup.done.intro}>
            <dl className="m-0 grid gap-3 rounded-lg border border-[#23354a] bg-[#0b1624] p-4 text-sm">
              <Summary term={t.setup.done.watchingFor}>
                {watched
                  .map(
                    (incident) =>
                      `${t.incidents[incident.id].label}${answers.incidents[incident.id] === "high" ? ` (${t.setup.watch.high})` : ""}`
                  )
                  .join(", ")}
              </Summary>
              <Summary term={t.setup.done.whenHappens}>
                {
                  carefulnessOptions.find(
                    (option) => option.value === answers.carefulness
                  )?.title
                }
              </Summary>
              <Summary term={t.setup.done.contacts}>
                {contacts.length === 0
                  ? t.setup.done.noContacts
                  : t.setup.done.contactsCount(contacts.length, connected)}
              </Summary>
              <Summary term={t.setup.done.language}>
                {languagePack(lang).nativeName}
              </Summary>
            </dl>
            {contacts.length > 0 && connected === 0 && (
              <Notice>{t.setup.done.connectedNone}</Notice>
            )}
            <div className="grid gap-1.5 rounded-lg border border-[#23354a] bg-[#0b1624] p-4">
              <span className="text-sm font-medium text-[#e8eef5]">
                {t.setup.done.testTitle}
              </span>
              <span className="text-sm text-[#a7adb2]">
                {t.setup.done.testBody}
              </span>
              <Button
                className="mt-1 justify-self-start bg-[#00c8f4] text-[#06131c] hover:bg-[#59ddf5]"
                onClick={() => finish(true)}
              >
                {t.setup.done.startWithTest}
              </Button>
            </div>
            <Nav
              back={() => setStep(3)}
              backLabel={t.back}
              next={{ label: t.setup.done.startNoTest, onClick: () => finish() }}
            />
          </Step>
        )}
      </div>
    </main>
  )
}

function Step({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <section className="grid gap-4">
      <div className="grid gap-1.5">
        <h1 className="m-0 text-2xl font-semibold">{title}</h1>
        <p className="m-0 text-sm leading-relaxed text-[#a7adb2]">{intro}</p>
      </div>
      {children}
    </section>
  )
}

function Choice({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      className={`rounded-lg border p-3 text-sm transition-colors ${selected ? "border-[#00c8f4] bg-[#10283a] text-white" : "border-[#263d54] bg-[#0e1b2a] text-[#d4e0ec] hover:border-[#287b95]"}`}
      role="radio"
      aria-checked={selected}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function Nav({
  back,
  backLabel = "Back",
  next,
}: {
  back?: () => void
  backLabel?: string
  next: { label: string; disabled?: boolean; onClick: () => void }
}) {
  return (
    <div className="flex justify-between gap-3 pt-2">
      {back ? (
        <Button
          className="border-[#263c53] bg-[#101e2d] text-[#d4e0ec] hover:bg-[#14283b]"
          variant="outline"
          onClick={back}
        >
          <ArrowLeft size={15} />
          {backLabel}
        </Button>
      ) : (
        <span />
      )}
      <Button
        className="bg-[#00c8f4] text-[#06131c] hover:bg-[#59ddf5]"
        disabled={next.disabled}
        onClick={next.onClick}
      >
        {next.label}
        <ArrowRight size={15} />
      </Button>
    </div>
  )
}

function Notice({ children }: { children: ReactNode }) {
  return <p className="m-0 text-sm text-[#e2b78e]">{children}</p>
}

function Summary({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-0.5">
      <dt className="text-xs text-[#858b92]">{term}</dt>
      <dd className="m-0 text-[#e8eef5]">{children}</dd>
    </div>
  )
}
