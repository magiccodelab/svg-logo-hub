# LogoHub 生产镜像：在仓库上下文里安装依赖、构建 Astro SSR，再只保留运行时文件。
# 数据库快照与 public/logos 会进入 dist/client，随镜像发布，不再单独同步到宿主机。
FROM oven/bun:1.4.3-slim AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
ENV NODE_ENV=production
RUN bun run dist

FROM oven/bun:1.4.3-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=34567 \
    LOGOS_DB_PATH=./data/logos.db \
    MALLOC_ARENA_MAX=2 \
    BUN_JSC_forceRAMSize=134217728

COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile --no-cache
COPY --from=build /app/dist ./dist
COPY --from=build /app/data/logos.db ./data/logos.db

EXPOSE 34567
CMD ["bun", "./dist/server/entry.mjs"]
