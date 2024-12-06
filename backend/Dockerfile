# FROM node:20-alpine

# RUN mkdir -p /home/node/app/node_modules && chown -R node:node /home/node/app

# WORKDIR /home/node/app

# USER node

# COPY --chown=node:node package*.json ./

# RUN npm ci

# COPY --chown=node:node . .

# ENV PORT=3000

# EXPOSE 3000

# CMD ["node", "index.js"]

FROM node:20-alpine AS base

FROM base AS builder

RUN apk add --no-cache gcompat
WORKDIR /home/node/app

COPY package*json tsconfig.json src ./
COPY ./.env.example ./.env

RUN npm ci && \
    npm run build && \
    npm prune --production

FROM base AS runner
WORKDIR /home/node/app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 hono

COPY --from=builder --chown=hono:nodejs /home/node/app/node_modules /home/node/app/node_modules
COPY --from=builder --chown=hono:nodejs /home/node/app/.env /home/node/app/.env
COPY --from=builder --chown=hono:nodejs /home/node/app/dist /home/node/app/dist
COPY --from=builder --chown=hono:nodejs /home/node/app/package.json /home/node/app/package.json
COPY --from=builder --chown=hono:nodejs /home/node/app/package.json /home/node/app/package.json

USER hono

COPY ./.env.example ./.env

ENV PORT=3000

EXPOSE 3000

CMD ["node", "/home/node/app/dist/index.js"]