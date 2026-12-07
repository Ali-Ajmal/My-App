# syntax=docker/dockerfile:1

# ---------- Stage 1: build the static site ----------
FROM node:22-alpine AS build
WORKDIR /app

# Install all deps (Vite is a devDependency and is needed to build)
COPY package.json package-lock.json ./
RUN npm ci

# Vite bakes VITE_* variables into the JS at build time
ARG VITE_API_URL=/api/v1
ENV VITE_API_URL=$VITE_API_URL

COPY . .
RUN npm run build

# ---------- Stage 2: serve with nginx as a non-root user ----------
# nginx-unprivileged runs as user "nginx" (uid 101) and listens on 8080
FROM nginxinc/nginx-unprivileged:1.29-alpine AS runtime

# The base image can lag behind Alpine security fixes (openssl, curl, musl...).
# Upgrade OS packages at build time, then drop back to the unprivileged user.
USER root
RUN apk upgrade --no-cache
USER 101

# Where nginx forwards /api requests (the server container)
ENV API_UPSTREAM=http://server:5000

# Rendered to /etc/nginx/conf.d/default.conf at startup (fills in ${API_UPSTREAM})
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# Only the built files come across from stage 1
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
