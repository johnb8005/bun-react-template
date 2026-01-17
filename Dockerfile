# Use Bun's official image
FROM oven/bun:1 AS base
WORKDIR /app

# Build arguments for versioning
ARG GIT_SHA=unknown
ARG GIT_VERSION=unknown

# Install dependencies
FROM base AS install
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile

# Build the client
FROM install AS build
COPY . .
RUN bun run build

# Production image
FROM base AS release

# Re-declare build args for this stage
ARG GIT_SHA=unknown
ARG GIT_VERSION=unknown

# Set environment variables from build args
ENV GIT_SHA=${GIT_SHA}
ENV GIT_VERSION=${GIT_VERSION}

COPY --from=install /app/node_modules ./node_modules
COPY --from=build /app/public ./public
COPY --from=build /app/src ./src
COPY --from=build /app/package.json ./
COPY --from=build /app/tsconfig.json ./
COPY --from=build /app/tailwind.config.js ./
COPY --from=build /app/postcss.config.js ./

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD bun --eval "fetch('http://localhost:3000/api/health').then(r => r.ok ? process.exit(0) : process.exit(1)).catch(() => process.exit(1))"

# Run the application
CMD ["bun", "run", "start"]
