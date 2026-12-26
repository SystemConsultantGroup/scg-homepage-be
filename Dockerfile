FROM node:20-slim AS build

WORKDIR /app
ENV HUSKY=0

COPY package*.json ./
RUN npm ci --legacy-peer-deps || npm install --legacy-peer-deps

COPY . .
RUN npm run build

FROM node:20-slim

ENV TZ=Asia/Seoul
ENV NODE_ENV=production

WORKDIR /app

COPY --from=build --chown=1001:1001 /app/package*.json ./
COPY --from=build --chown=1001:1001 /app/node_modules ./node_modules
COPY --from=build --chown=1001:1001 /app/dist ./dist
RUN mkdir -p /app/.adminjs && chown -R 1001:1001 /app/.adminjs \
 && node -e "require('nest-raven'); require('@sentry/node'); require('adminjs'); require('bcrypt');"

USER 1001:1001

EXPOSE 8000

CMD ["node", "dist/main"]
