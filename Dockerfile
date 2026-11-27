# syntax=docker/dockerfile:1

# 1. Build situs statis
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && npm run check:copy
# Kompres teks sekali di sini supaya Caddy menyajikan .br/.gz tanpa kerja tambahan.
RUN apk add --no-cache brotli \
 && find dist -type f \( -name '*.html' -o -name '*.css' -o -name '*.js' -o -name '*.svg' -o -name '*.xml' -o -name '*.txt' -o -name '*.json' \) \
    -exec sh -c 'gzip -9kf "$1" && brotli -kf -q 11 "$1"' _ {} \;

# 2. Sajikan dengan Caddy
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
EXPOSE 80
