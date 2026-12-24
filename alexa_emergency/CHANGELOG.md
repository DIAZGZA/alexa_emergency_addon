# Cambios

## 1.5.0
- **Micrófono ESP32 (Fase A).** El Guardián puede escuchar por un ESP32 (ESPHome
  `microphone_http_stream`, PCM S16LE 16 kHz) además del micro del navegador. Nuevo
  selector **"Fuente de audio"** en el panel, visible si configuras micros en la
  opción `esp32_mics` (lista de `name` + `url`). El audio del ESP32 se reenvía por
  el **mismo origen** (rutas `GET /api/mic-sources` y `GET /api/mic-stream`) para
  evitar el bloqueo *mixed-content*, y alimenta el mismo detector de sonidos (YAMNet)
  y los fragmentos para STT.
  - Nota: el reconocimiento de **voz en vivo** sigue usando el micro del navegador
    (la Web Speech API no admite fuente externa). La detección de sonidos y la
    transcripción por fragmento sí usan el audio del ESP32.

## 1.4.0
- **Interfaz traducida.** Toda la UI (asistente, pantalla principal, prueba del
  sistema y contactos) sigue el idioma elegido: **español**, inglés y árabe
  (el árabe usa de momento los textos en inglés en los rótulos). Nuevo diccionario
  en `lib/ui/strings.ts`.
- **Autodescubrimiento del Echo.** Si dejas `HA_ANNOUNCE_TARGET` vacío, el add-on
  busca solo los `media_player` de Alexa/Echo activos en Home Assistant y avisa en ellos.
  Nueva ruta `GET /api/media-players` para ver los que detecta (`?all=1` incluye todos).

## 1.3.2
- **Arreglo del reinicio en bucle:** quitado `output: standalone` de `next.config.js`.
  Chocaba con `next start` (que es lo que arranca el add-on) y hacía que el contenedor
  se reiniciara una y otra vez. Ahora `next start` sirve el panel correctamente.

## 1.3.1
- **Arreglo de build:** faltaba el texto en español de los botones «Estoy bien / Pedir ayuda»
  en `confirmation-prompt.tsx` (al añadir el idioma `es` el *type-check* lo exigía).
- Retirada la clave `eslint` de `next.config.js` (Next 16 ya no la admite).

## 1.3.0
- **Español añadido** a los avisos: nuevo pack de idioma `es` (con el 112 de España) y
  **voz grabada en español** (15 clips en `public/audio/monitor/es`, voz neuronal).
- **Clasificador local (Ollama)**: nuevo `CLASSIFIER_PROVIDER: ollama` que usa tu propia
  máquina (p. ej. la VM en casa) con `OLLAMA_BASE_URL` y `OLLAMA_MODEL`. Mismo prompt y
  salida que el de Anthropic, pero **sin que el audio salga a la nube**. Si falla, cae a reglas.
- Prompt del clasificador neutro (ya no fijado a un país) y compartido entre proveedores.
- **Aviso por Amazon Echo (opcional):** al escalar, el add-on puede hacer que tu Echo
  **hable** el aviso a través de Home Assistant (`notify.alexa_media`), con `ECHO_ANNOUNCE`,
  `HA_ANNOUNCE_SERVICE` y `HA_ANNOUNCE_TARGET`. El Echo NO hace de micrófono (Amazon no lo
  permite): el sensor sigue siendo la tablet/móvil/mini-PC con el panel abierto.

## 1.2.0
- **Arranque de producción.** El Dockerfile ya no clona el repo de GitHub (usa el
  contexto de build con `COPY`) y arranca el servidor de **producción** de Next.js
  (`pnpm start`) en vez del de desarrollo (`pnpm dev`). pnpm 12 para cuadrar con
  `package.json`.
- **Secretos ocultos.** Todas las claves (Anthropic, Groq, Telegram, AWS, Supabase,
  `ACK_TOKEN_SECRET`, `CRON_SECRET`) pasan a `password?` para que la interfaz las
  enmascare.
- **Puerto directo** (3000) como alternativa si el panel por *ingress* no carga.
- **Quitada la marca "Alexa":** la página principal (`/`) ahora muestra el monitor
  real (antes era una demo con el logo de Amazon). Retirados el logo y los audios de
  esa demo. Add-on renombrado a «Guardián de Emergencias por Voz».
- README con botón de instalación real y descripción.

### Pendiente
- Interfaz bajo *ingress* con Next.js (los recursos `/_next/` no respetan el path de
  ingress): usar el puerto directo mientras tanto.
- Idioma **español** (avisos y audios) — ahora solo inglés/árabe.
- Limpieza del código `components/alexa/*` no utilizado.
