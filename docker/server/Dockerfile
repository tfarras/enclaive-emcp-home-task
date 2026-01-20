###############
# DEVELOPMENT #
###############
FROM node:22-slim AS development

ARG ENV

ENV ENVIRONMENT="$ENV"

# Install curl
RUN apt-get update && apt-get install -y curl

WORKDIR /app

COPY --chown=1000:1000 package*.json .

RUN npm install

USER 1000

###########
# BUILD #
###########
FROM node:22-slim AS build

ARG ENV

ENV ENVIRONMENT="$ENV"
ENV NODE_ENV=production

# Install curl
RUN apt-get update && apt-get install -y curl

WORKDIR /app

COPY --chown=1000:1000 . .
COPY --chown=1000:1000 --from=development /app/.npmrc .
COPY --chown=1000:1000 --from=development /app/node_modules ./node_modules

RUN npm run patches:apply

USER 1000

##############
# PRODUCTION #
##############
FROM node:22-slim AS production

ARG ENV

ENV ENVIRONMENT="$ENV"

# Install curl
RUN apt-get update && apt-get install -y curl

WORKDIR /app

USER 1000

COPY --chown=1000:1000 --from=build /app/node_modules ./node_modules
COPY --chown=1000:1000 --from=build /app/dist ./dist

CMD ["node", "dist/main"]
