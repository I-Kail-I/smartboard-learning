FROM oven/bun:1.4-alpine AS development
COPY . /app
WORKDIR /app
RUN npm ci

FROM oven/bun:1.4-alpine AS builder-stage
COPY . /app/
COPY --from=development /app/node_modules /app/node_modules
WORKDIR /app
RUN npm run build

FROM oven/bun:1.4-alpine AS production
COPY ./package.json package-lock.json /app/
COPY --from=builder-stage /app/build /app/build
WORKDIR /app
RUN npm ci --omit=dev
ENTRYPOINT [ "bun" ]
CMD [ "run", "start" ]