/*
 * UI text in every language the app offers. `en` is the source of truth; `es`
 * must match its exact shape (TypeScript enforces it). Arabic chrome falls back
 * to English for now (the safety content and voice are still Arabic via the
 * language pack). Add a language here and in lib/safety/languages.
 */
import type { IncidentTypeId, Language } from "@/lib/safety/types"

type IncidentText = { label: string; description: string }

const en = {
  appName: "Home Safety Monitor",
  returnHome: "Return to home",
  close: "Close",
  settings: "Settings",
  back: "Back",
  next: "Next",

  incidents: {
    smoke_co_alarm: {
      label: "Smoke or carbon monoxide alarm",
      description:
        "The beeping of a smoke, fire or gas alarm, or someone saying there is a fire.",
    },
    medical_distress: {
      label: "Spoken medical distress",
      description:
        "Someone saying they cannot breathe, their chest or head hurts, or they feel dizzy.",
    },
    fall: {
      label: "Possible fall",
      description:
        "A heavy thud or crash, or someone saying they fell or cannot get up.",
    },
    help_call: {
      label: "Call for help",
      description:
        "Someone calling “help”, or asking to call family or an ambulance.",
    },
    screaming_crying: {
      label: "Prolonged screaming or crying",
      description: "Screaming or crying that goes on for several seconds.",
    },
    glass_break: {
      label: "Glass breaking",
      description: "The sound of glass or a window shattering.",
    },
  } satisfies Record<IncidentTypeId, IncidentText>,

  setup: {
    steps: ["Language", "Watch for", "Alerts", "Contacts", "Done"],
    device: {
      title: "Set up this device",
      intro:
        "This tablet or laptop becomes the home's safety monitor. Choose the language people speak at home.",
    },
    watch: {
      title: "What should we watch for?",
      intro:
        "Choose High for what matters most in this home: the monitor reacts to fainter sounds and always asks. Choose Off for things you do not need.",
      fallHighNote:
        "Falls on High: any sudden loud impact also counts as a possible fall, so you may be asked a little more often.",
      off: "Off",
      normal: "Normal",
      high: "High",
    },
    alerts: {
      title: "When should we ask?",
      intro:
        "Something was detected. Should the monitor ask “Are you okay?” straight away, or let the AI check what was said first?",
    },
    carefulness: {
      alwaysAsk: {
        title: "Always ask",
        body: "Ask “Are you okay?” every time something is detected. Fastest, never second-guesses. Best for someone who lives alone.",
      },
      balanced: {
        title: "Balanced (recommended)",
        body: "AI listens to what was said and skips the question only when it is very sure nothing is wrong, like a TV show.",
      },
      onlyWhenSure: {
        title: "Fewer interruptions",
        body: "Needs stronger sounds and lets the AI skip more false alarms. For busy, noisy homes.",
      },
    },
    contacts: {
      title: "Who should we alert?",
      intro:
        "If nobody answers, or someone asks for help, these people get a Telegram message one after another until one of them responds. Each person opens their invite once and taps Start.",
    },
    done: {
      title: "All set",
      intro:
        "Here is how this home is protected. You can change any of it later in Settings.",
      watchingFor: "Watching for",
      whenHappens: "When something happens",
      contacts: "Contacts",
      language: "Language",
      noContacts: "None yet: nobody can be alerted",
      contactsCount: (added: number, connected: number) =>
        `${added} added, ${connected} connected`,
      connectedNone:
        "No contact has connected yet. Alerts start working as soon as one of them taps Start in Telegram or confirms their email.",
      testTitle: "Recommended: run a test first",
      testBody:
        "The monitor asks a practice question to check the microphone and voice, and sends your contacts a message marked TEST so they can try the reply buttons. Nothing real is triggered.",
      startWithTest: "Start and run a test",
      startNoTest: "Start without a test",
    },
  },

  main: {
    heroChecking: "Checking what was said…",
    heroListening: "Listening",
    heroStarting: "Starting…",
    heroPaused: "Paused",
    subChecking: (label: string) => `Heard something that may be: ${label}`,
    subListening: "All quiet. You will be asked if anything sounds wrong.",
    subPaused: "Start monitoring to keep this home safe.",
    pause: "Pause monitoring",
    starting: "Starting...",
    start: "Start monitoring",
    chipSound: "Sound",
    chipSpeech: "Speech",
    chipContacts: "Contacts",
    chipAlerts: "Alerts",
    connectedCount: (n: number) => `${n} connected`,
    soundPaused: "Paused",
    soundReady: "Recognising",
    soundError: "Could not load",
    soundLoading: "Loading…",
    speechPaused: "Paused",
    speechUseChrome: "Use Chrome",
    speechBlocked: "Blocked",
    speechStarting: "Starting…",
    carefulnessAlwaysAsk: "Always ask",
    carefulnessFewer: "Fewer interruptions",
    carefulnessBalanced: "Balanced",
    watchingFor: "Watching for",
    high: "High",
    recentActivity: "Recent activity",
    nothingYet: "Nothing yet. Anything the monitor notices will appear here.",
    gettingHelp: (label: string) => `Getting help: ${label}`,
    noAnswerInTime: "There was no answer in time.",
    helpRequested: "Help was requested.",
    escAlerting: "Alerting your contacts…",
    escOnTheWay: (name: string) => `🚗 ${name} is on the way.`,
    escCalling: (name: string) => `📞 ${name} is calling you now.`,
    escHandling: (name: string) => `${name} is handling it.`,
    escUnacknowledged: (num: string) =>
      `Nobody has answered yet. Call ${num} if you can.`,
    escEscalating:
      "Alerting your contacts one by one until someone responds. The monitor keeps listening.",
    footer: (seconds: number, num: string) =>
      `Keep this screen open on a plugged-in device. Only the last ${seconds} seconds of sound are kept in memory, and audio is sent only when something is detected. In an emergency, call ${num}.`,
    hideHears: "Hide what the monitor hears",
    showHears: "Show what the monitor hears",
    sounds: "Sounds",
    words: (lang: string) => `Words (${lang})`,
    voice: "Voice",
    browserDefault: "browser default",
  },

  test: {
    title: "Test the system",
    intro:
      "The monitor asks a practice question out loud. Answer it to check the microphone and the voice. Nothing real is triggered.",
    alsoContactsBefore: "Also send a ",
    alsoContactsBold: "TEST",
    alsoContactsAfter:
      " alert to my contacts, so they can try the reply buttons. It never repeats or escalates.",
    run: "Run a test",
    busy: "A real alert is in progress. Test once it is over.",
    runAgain: "Run again",
    stop: "Stop test",
    steps: {
      microphone: "Microphone",
      voice: "The monitor speaks",
      speech: "The monitor understands you",
      contacts: "Contacts get it, and their answer is heard here",
    },
  },

  contacts: {
    none: "No contacts yet. Add the people who should be alerted, in order.",
    copied: "Copied",
    addTelegram: "Add Telegram",
    sendInvite: "Send invite",
    namePlaceholder: "Name, e.g. Sara (daughter)",
    emailPlaceholder: "Email (optional)",
    add: "Add",
    couldNotAdd: "Could not add the contact.",
    couldNotLoad: "Could not load contacts.",
    shareText: (link: string) =>
      `You are an emergency contact for our home safety monitor. Open this link and tap Start: ${link}`,
    reachBoth: "Connected on Telegram and email",
    reachTelegram: "Connected on Telegram",
    reachEmail: "Connected by email",
    reachPending:
      "Waiting for them to confirm the email, or open the Telegram invite",
    reachWaiting: "Waiting for them to open the invite and tap Start",
    noEmail: "No email",
    changeEmail: "Change",
    addEmail: "Add email",
    saving: "Saving…",
    save: "Save",
    emailFailed: "Sign-up failed. Tap Change and save again.",
    emailConfirmed: "✓ Confirmed: email alerts are on.",
    emailPending:
      "They must click the confirmation link AWS emailed them (check spam).",
  },
}

export type UiText = typeof en

const es: UiText = {
  appName: "Monitor de Seguridad del Hogar",
  returnHome: "Volver al inicio",
  close: "Cerrar",
  settings: "Ajustes",
  back: "Atrás",
  next: "Siguiente",

  incidents: {
    smoke_co_alarm: {
      label: "Alarma de humo o monóxido de carbono",
      description:
        "El pitido de una alarma de humo, incendio o gas, o alguien que dice que hay fuego.",
    },
    medical_distress: {
      label: "Malestar médico dicho en voz alta",
      description:
        "Alguien que dice que no puede respirar, que le duele el pecho o la cabeza, o que se marea.",
    },
    fall: {
      label: "Posible caída",
      description:
        "Un golpe fuerte y seco, o alguien que dice que se ha caído o que no puede levantarse.",
    },
    help_call: {
      label: "Petición de ayuda",
      description:
        "Alguien que grita «ayuda», o que pide llamar a la familia o a una ambulancia.",
    },
    screaming_crying: {
      label: "Gritos o llanto prolongados",
      description: "Gritos o llanto que duran varios segundos.",
    },
    glass_break: {
      label: "Rotura de cristales",
      description: "El sonido de un cristal o una ventana al romperse.",
    },
  },

  setup: {
    steps: ["Idioma", "Qué vigilar", "Avisos", "Contactos", "Listo"],
    device: {
      title: "Configura este dispositivo",
      intro:
        "Esta tablet u ordenador se convierte en el monitor de seguridad del hogar. Elige el idioma que se habla en casa.",
    },
    watch: {
      title: "¿Qué debemos vigilar?",
      intro:
        "Pon Alto para lo que más importa en esta casa: el monitor reacciona a sonidos más débiles y siempre pregunta. Pon Apagado para lo que no necesites.",
      fallHighNote:
        "Caídas en Alto: cualquier golpe fuerte y repentino también cuenta como posible caída, así que puede que se te pregunte algo más a menudo.",
      off: "Apagado",
      normal: "Normal",
      high: "Alto",
    },
    alerts: {
      title: "¿Cuándo debemos preguntar?",
      intro:
        "Se ha detectado algo. ¿El monitor debe preguntar «¿Estás bien?» enseguida, o dejar que la IA compruebe primero lo que se dijo?",
    },
    carefulness: {
      alwaysAsk: {
        title: "Preguntar siempre",
        body: "Pregunta «¿Estás bien?» cada vez que se detecta algo. Lo más rápido, nunca lo pone en duda. Ideal para quien vive solo.",
      },
      balanced: {
        title: "Equilibrado (recomendado)",
        body: "La IA escucha lo que se dijo y solo se salta la pregunta cuando está muy segura de que no pasa nada, como en un programa de la tele.",
      },
      onlyWhenSure: {
        title: "Menos interrupciones",
        body: "Exige sonidos más fuertes y deja que la IA descarte más falsas alarmas. Para casas concurridas y con ruido.",
      },
    },
    contacts: {
      title: "¿A quién avisamos?",
      intro:
        "Si nadie responde, o alguien pide ayuda, estas personas reciben un mensaje de Telegram una tras otra hasta que una responda. Cada persona abre su invitación una vez y pulsa Iniciar.",
    },
    done: {
      title: "Todo listo",
      intro:
        "Así queda protegida esta casa. Puedes cambiar cualquier cosa luego en Ajustes.",
      watchingFor: "Vigilando",
      whenHappens: "Cuando pasa algo",
      contacts: "Contactos",
      language: "Idioma",
      noContacts: "Ninguno todavía: no se puede avisar a nadie",
      contactsCount: (added: number, connected: number) =>
        `${added} añadidos, ${connected} conectados`,
      connectedNone:
        "Ningún contacto se ha conectado aún. Los avisos empiezan a funcionar en cuanto uno pulse Iniciar en Telegram o confirme su correo.",
      testTitle: "Recomendado: haz antes una prueba",
      testBody:
        "El monitor hace una pregunta de prueba para comprobar el micrófono y la voz, y envía a tus contactos un mensaje marcado como PRUEBA para que prueben los botones de respuesta. No se dispara nada real.",
      startWithTest: "Empezar y hacer una prueba",
      startNoTest: "Empezar sin prueba",
    },
  },

  main: {
    heroChecking: "Comprobando lo que se dijo…",
    heroListening: "Escuchando",
    heroStarting: "Iniciando…",
    heroPaused: "En pausa",
    subChecking: (label: string) => `He oído algo que podría ser: ${label}`,
    subListening: "Todo tranquilo. Se te preguntará si algo suena mal.",
    subPaused: "Inicia el monitor para mantener la casa segura.",
    pause: "Pausar monitor",
    starting: "Iniciando...",
    start: "Iniciar monitor",
    chipSound: "Sonido",
    chipSpeech: "Voz",
    chipContacts: "Contactos",
    chipAlerts: "Avisos",
    connectedCount: (n: number) => `${n} conectados`,
    soundPaused: "En pausa",
    soundReady: "Reconociendo",
    soundError: "No se pudo cargar",
    soundLoading: "Cargando…",
    speechPaused: "En pausa",
    speechUseChrome: "Usa Chrome",
    speechBlocked: "Bloqueado",
    speechStarting: "Iniciando…",
    carefulnessAlwaysAsk: "Preguntar siempre",
    carefulnessFewer: "Menos interrupciones",
    carefulnessBalanced: "Equilibrado",
    watchingFor: "Vigilando",
    high: "Alto",
    recentActivity: "Actividad reciente",
    nothingYet: "Nada todavía. Lo que el monitor detecte aparecerá aquí.",
    gettingHelp: (label: string) => `Pidiendo ayuda: ${label}`,
    noAnswerInTime: "No hubo respuesta a tiempo.",
    helpRequested: "Se pidió ayuda.",
    escAlerting: "Avisando a tus contactos…",
    escOnTheWay: (name: string) => `🚗 ${name} va de camino.`,
    escCalling: (name: string) => `📞 ${name} te está llamando ahora.`,
    escHandling: (name: string) => `${name} se está encargando.`,
    escUnacknowledged: (num: string) =>
      `Nadie ha respondido aún. Llama al ${num} si puedes.`,
    escEscalating:
      "Avisando a tus contactos uno a uno hasta que alguien responda. El monitor sigue escuchando.",
    footer: (seconds: number, num: string) =>
      `Deja esta pantalla abierta en un dispositivo enchufado. Solo se guardan en memoria los últimos ${seconds} segundos de sonido, y el audio se envía solo cuando se detecta algo. En una emergencia, llama al ${num}.`,
    hideHears: "Ocultar lo que oye el monitor",
    showHears: "Mostrar lo que oye el monitor",
    sounds: "Sonidos",
    words: (lang: string) => `Palabras (${lang})`,
    voice: "Voz",
    browserDefault: "predeterminada del navegador",
  },

  test: {
    title: "Probar el sistema",
    intro:
      "El monitor hace una pregunta de prueba en voz alta. Respóndela para comprobar el micrófono y la voz. No se dispara nada real.",
    alsoContactsBefore: "Enviar también un aviso de ",
    alsoContactsBold: "PRUEBA",
    alsoContactsAfter:
      " a mis contactos, para que prueben los botones de respuesta. Nunca se repite ni escala.",
    run: "Hacer una prueba",
    busy: "Hay un aviso real en curso. Haz la prueba cuando termine.",
    runAgain: "Repetir",
    stop: "Detener prueba",
    steps: {
      microphone: "Micrófono",
      voice: "El monitor habla",
      speech: "El monitor te entiende",
      contacts: "Los contactos lo reciben y su respuesta se ve aquí",
    },
  },

  contacts: {
    none: "Aún no hay contactos. Añade a las personas que deben recibir el aviso, en orden.",
    copied: "Copiado",
    addTelegram: "Añadir Telegram",
    sendInvite: "Enviar invitación",
    namePlaceholder: "Nombre, p. ej. Sara (hija)",
    emailPlaceholder: "Correo (opcional)",
    add: "Añadir",
    couldNotAdd: "No se pudo añadir el contacto.",
    couldNotLoad: "No se pudieron cargar los contactos.",
    shareText: (link: string) =>
      `Eres un contacto de emergencia de nuestro monitor de seguridad del hogar. Abre este enlace y pulsa Iniciar: ${link}`,
    reachBoth: "Conectado por Telegram y correo",
    reachTelegram: "Conectado por Telegram",
    reachEmail: "Conectado por correo",
    reachPending:
      "Esperando a que confirme el correo, o a que abra la invitación de Telegram",
    reachWaiting: "Esperando a que abra la invitación y pulse Iniciar",
    noEmail: "Sin correo",
    changeEmail: "Cambiar",
    addEmail: "Añadir correo",
    saving: "Guardando…",
    save: "Guardar",
    emailFailed: "Falló el alta. Pulsa Cambiar y guarda otra vez.",
    emailConfirmed: "✓ Confirmado: los avisos por correo están activos.",
    emailPending:
      "Debe pulsar el enlace de confirmación que le envió AWS por correo (mira el spam).",
  },
}

const UI: Record<Language, UiText> = { en, es, ar: en }

export function uiText(language: Language): UiText {
  return UI[language] ?? en
}
