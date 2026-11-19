FROM oven/bun:1.4-alpine AS development
COPY . /app
WORKDIR /app
RUN bun install --frozen-lockfile

FROM oven/bun:1.4-alpine AS builder-stage
COPY . /app/
COPY --from=development /app/node_modules /app/node_modules
WORKDIR /app
RUN bun run build

FROM oven/bun:1.4-alpine AS production
COPY ./package.json bun.lock /app/
COPY --from=builder-stage /app/build /app/build
WORKDIR /app
RUN bun install --frozen-lockfile --omit=dev
ENTRYPOINT [ "bun" ]
CMD [ "run", "start" ]