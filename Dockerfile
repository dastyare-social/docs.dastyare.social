FROM docker.arvancloud.ir/oven/bun:1.3.14-debian AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
ENV NODE_ENV=production
RUN bun run build

FROM docker.arvancloud.ir/oven/bun:1.3.14-debian AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=6842
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/bun.lock ./bun.lock
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/next.config.mjs ./next.config.mjs
EXPOSE 6842
CMD ["bun", "run", "start"]
