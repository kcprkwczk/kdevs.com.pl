# syntax=docker/dockerfile:1
# Serwer Astro (standalone, @astrojs/node). Build wieloetapowy, użytkownik bez roota.

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
RUN addgroup -S app && adduser -S -G app app
USER app
EXPOSE 4321
CMD ["node", "./dist/server/entry.mjs"]
