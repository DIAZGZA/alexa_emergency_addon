ARG BUILD_FROM=ghcr.io/home-assistant/aarch64-base:latest
FROM ${BUILD_FROM}

# Node.js + utilidades. (bash para el arranque, jq para mapear las opciones,
# alsa/pulse para el audio del micrófono.)
RUN apk add --no-cache \
    nodejs \
    npm \
    jq \
    bash \
    alsa-utils \
    pulseaudio-utils

# pnpm a la versión que declara package.json (packageManager).
RUN npm install -g pnpm@12

WORKDIR /app

# Se copia el contexto de build (la carpeta del add-on), NO se clona de GitHub:
# así se construye exactamente este código, funciona como add-on privado y no
# necesita red ni el truco de CACHE_BUST.
COPY . .

# Instalar y compilar en modo producción.
RUN pnpm install --no-frozen-lockfile \
    && pnpm build

ENV NODE_ENV=production
EXPOSE 3000

# Arranque: vuelca las opciones de Home Assistant a .env.local y lanza el
# servidor de PRODUCCIÓN de Next.js (antes era `pnpm dev`, el de desarrollo).
CMD ["/bin/bash", "-c", "if [ -f /data/options.json ]; then jq -r 'to_entries | .[] | \"\\(.key)=\\(.value)\"' /data/options.json > .env.local; fi && pnpm start"]
