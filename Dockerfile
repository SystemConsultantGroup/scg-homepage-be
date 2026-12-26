FROM node:20-slim AS build

WORKDIR /app
ENV HUSKY=0

COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .
RUN npm run build && npm prune --omit=dev --legacy-peer-deps

FROM node:20-slim

ENV TZ=Asia/Seoul
ENV NODE_ENV=production

WORKDIR /app

COPY --from=build --chown=1001:1001 /app/package*.json ./
COPY --from=build --chown=1001:1001 /app/node_modules ./node_modules
COPY --from=build --chown=1001:1001 /app/dist ./dist

USER 1001:1001

EXPOSE 8000

CMD ["node", "dist/main"]
