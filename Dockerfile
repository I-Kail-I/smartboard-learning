FROM bun:1.4.4-alpine@sha256:4cf82f5686b196504fe119db3fcd9185b191f82ece82c40680e597228ec6070a AS development
COPY . /app
WORKDIR /app
RUN npm ci



FROM bun:1.4.4-alpine@sha256:4cf82f5686b196504fe119db3fcd9185b191f82ece82c40680e597228ec6070a AS builder-stage
COPY . /app/
COPY --from=development /app/node_modules /app/node_modules
WORKDIR /app
RUN npm run build

FROM bun:1.4.4-alpine@sha256:4cf82f5686b196504fe119db3fcd9185b191f82ece82c40680e597228ec6070a AS production
COPY ./package.json package-lock.json /app/
COPY --from=builder-stage /app/build /app/build
WORKDIR /app
RUN npm ci --omit=dev
ENTRYPOINT [ "bun" ]
CMD [ "run", "start" ]