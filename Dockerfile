# StudyBase as one container: docker build -t studybase . && docker run -p 3000:3000 -e OPENAI_API_KEY=... studybase
FROM node:20-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && npm prune --omit=dev --no-audit --no-fund

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
# Course resources come from this file when GOOGLE_CREDENTIALS_JSON isn't set.
# Fill it from Firestore with scripts/export-resources.mjs.
ENV STUDYBASE_RESOURCES_FILE=/app/data/resources.json
ENV STUDYBASE_WEB_SEARCH=if-configured
COPY --from=build --chown=node:node /app/package.json /app/next.config.js ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next ./.next
COPY --from=build --chown=node:node /app/data ./data
USER node
EXPOSE 3000
CMD ["node_modules/.bin/next", "start", "-H", "0.0.0.0", "-p", "3000"]
