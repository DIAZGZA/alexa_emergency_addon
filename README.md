# Guardián de Emergencias por Voz — for Home Assistant

[![Añadir repositorio a Home Assistant](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2FDIAZGZA%2Falexa_emergency_addon)

Add-on de Home Assistant que **escucha por el micrófono** y, si detecta una
emergencia, **avisa a tus contactos** hasta que alguien confirma.

## Qué hace

1. Escucha de forma continua y **detecta disparadores**: impactos/caídas, sonidos
   peligrosos (cristales, gritos, alarma de humo…) y frases de ayuda.
2. Al saltar, hace una **comprobación hablada** ("¿estás bien?") y escucha la respuesta.
3. **Transcribe** (STT) y **clasifica el incidente** (Claude Haiku 4.5 o reglas).
4. Si se confirma o no respondes, **escala a tus contactos** por **Telegram / email /
   SMS (AWS SNS)** con **enlaces de confirmación**, reintentos y recordatorios.
5. Guarda los incidentes (en memoria o Supabase), con retención e historial.

## Instalación

1. Pulsa el botón de arriba (o Ajustes → Complementos → Tienda → ⋮ → Repositorios y
   añade `https://github.com/DIAZGZA/alexa_emergency_addon`).
2. Instala **Guardián de Emergencias por Voz** y ábrelo.
3. En **Configuración**, rellena las claves de los proveedores que uses
   (Anthropic, Groq, Telegram, AWS, Supabase…). Todas se guardan como contraseña.

## Idiomas

**Interfaz, avisos y voz en español** (112), inglés y árabe; se cambia con el selector
de idioma. El español trae voz grabada; los idiomas sin grabación usan la voz del navegador.
(La UI en árabe muestra de momento los rótulos en inglés.)

## Clasificador local (sin nube)

Puedes clasificar los incidentes **en tu propia red** con Ollama en vez de Anthropic:

- `CLASSIFIER_PROVIDER: ollama`
- `OLLAMA_BASE_URL`: tu Ollama, p. ej. `http://192.168.1.10:11434`
- `OLLAMA_MODEL`: un modelo que tengas descargado, p. ej. `qwen2.5:7b` o `llama3.2`

Así el audio **no sale de casa** para clasificarse. Si el modelo local falla, cae a reglas.

## Aviso por Amazon Echo (opcional)

El Echo **no puede ser el micrófono** (Amazon no deja que apps de terceros usen su micro):
el sensor es la **tablet/móvil/mini-PC** con el panel abierto. Pero el Echo **sí puede
"cantar" el aviso**: cuando salta una emergencia, el add-on hace que tu Echo **hable** a
través de Home Assistant (integración *Alexa Media Player*, con tu cuenta Amazon):

- `ECHO_ANNOUNCE: true`
- `HA_ANNOUNCE_SERVICE`: `notify.alexa_media` (por defecto)
- `HA_ANNOUNCE_TARGET`: el nombre/entidad de tu Echo (varios separados por comas).
  **Si lo dejas vacío, el add-on detecta solo los Echo activos** y avisa en todos.
- `HA_ANNOUNCE_MESSAGE`: el texto a decir (opcional)

Para ver qué dispositivos detecta: `GET /api/media-players` (`?all=1` para todos).
Requiere tener la integración *Alexa Media Player* configurada en Home Assistant.

## Privacidad

Según los proveedores que elijas, el audio y su transcripción pueden salir a la nube
(Groq para STT, Anthropic para clasificar, Telegram/AWS para avisar) — o quedarse en local
con el clasificador **Ollama**. El almacén por defecto es **en memoria** (`STORE_PROVIDER: memory`).

## Notas

- Interfaz **Next.js**. Si el panel por *ingress* no cargara los recursos, hay un
  **puerto directo** (3000) como alternativa.
