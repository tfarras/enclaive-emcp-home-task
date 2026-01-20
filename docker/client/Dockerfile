###############
# DEVELOPMENT #
###############
FROM node:22-slim AS development

# Install curl
RUN apt-get update && apt-get install -y curl

WORKDIR /app

COPY --chown=1000:1000 package*.json .

RUN npm install

EXPOSE 3000

###########
# BUILD   #
###########
FROM node:22-slim AS build

ENV NODE_ENV=production

# Install curl
RUN apt-get update && apt-get install -y curl

WORKDIR /app

COPY --chown=1000:1000 . .
COPY --chown=1000:1000 --from=development /app/node_modules ./node_modules

RUN npm run build

##############
# PRODUCTION #
##############
FROM node:22-slim AS production

# Install curl
RUN apt-get update && apt-get install -y curl

WORKDIR /app

RUN npm install -g serve

COPY --chown=1000:1000 --from=build /app/dist ./dist
EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
