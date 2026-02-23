FROM oven/bun:latest as builder

WORKDIR /app

COPY package.json ./
COPY bun.lock ./

RUN bun install --frozen-lockfile

COPY . .

RUN bun run build



FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf

COPY --from=builder /app/public /usr/share/nginx/html

EXPOSE 80

ENV VITE_KEYCLOAK_URL=undefined
ENV VITE_KEYCLOAK_REALM=undefined
ENV VITE_KEYCLOAK_CLIENT=undefined
ENV VITE_BACKEND_HOST=undefined
ENV VITE_BACKEND_PORT=undefined