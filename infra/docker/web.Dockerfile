# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim AS deps
WORKDIR /app/apps/web
COPY apps/web/package.json apps/web/package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM deps AS source
COPY content/ /app/content/
COPY apps/server/openapi.json /app/apps/server/openapi.json
COPY apps/web/ ./

FROM source AS dev
CMD ["npm", "run", "dev"]

# Types, lint, unit tests, and proof that the API types match the server contract.
FROM source AS tests
RUN cp src/api/schema.ts /tmp/schema.ts
CMD ["sh", "-c", "npm run types && cmp src/api/schema.ts /tmp/schema.ts && npm run check && npm run lint && npm test"]

FROM source AS build
RUN npm run check && npm run build

FROM source AS offline-build
RUN npm run build:offline

# One HTML file that works from a USB stick. docker build --target offline --output dist .
FROM scratch AS offline
COPY --from=offline-build /app/apps/web/dist-offline/index.html /index.html

FROM nginxinc/nginx-unprivileged:1.29-alpine AS runtime
COPY infra/nginx/site.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
