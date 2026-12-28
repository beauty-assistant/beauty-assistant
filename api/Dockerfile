# Build from the repository root: the api depends on the sibling `shared` package.
#   docker build -f api/Dockerfile .
FROM node:24-slim
WORKDIR /repo

COPY shared ./shared
COPY api/package.json api/package-lock.json ./api/
RUN npm --prefix shared ci && npm --prefix api ci

COPY api ./api
# `prebuild` also builds `shared`.
RUN npm --prefix api run build

ENV NODE_ENV=production
WORKDIR /repo/api
USER node
CMD ["node", "dist/main"]
