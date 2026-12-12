FROM node:26.15.0-slim AS builder
WORKDIR /app

# Install bun
RUN npm install -g bun@1.4.4

# Bun needs the workspace manifests when resolving the frozen lockfile.
COPY . .
RUN bun install --frozen-lockfile --ignore-scripts
RUN bunx electron-vite build --config packages/desktop/electron.vite.config.ts
RUN node scripts/pack-web-cli.js

# ---- Runtime image ----
FROM oven/bun:1.4.4 AS runtime
WORKDIR /app

# officecli (the Office preview component, auto-installed at runtime by the
# backend) is a .NET binary that aborts on startup without ICU, and Debian
# base images don't ship it. libicu-dev is version-agnostic so it keeps
# resolving the right libicuNN when the base image bumps Debian releases.
RUN apt-get update \
    && apt-get install -y --no-install-recommends libicu-dev \
    && rm -rf /var/lib/apt/lists/*

COPY --from=builder /app/dist-web-cli/staging/aionui-web/ ./

ENV PORT=3000
ENV NODE_ENV=production
ENV ALLOW_REMOTE=true
ENV DATA_DIR=/data

VOLUME ["/data"]
EXPOSE 3000

CMD ["sh", "-c", "export AIONUI_ALLOW_REMOTE=$ALLOW_REMOTE AIONUI_DATA_DIR=$DATA_DIR; exec ./aionui-web start"]
