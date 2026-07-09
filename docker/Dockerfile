FROM node:20-alpine as builder

ARG VITE_BACKEND_HOST=backend-service
ARG VITE_BACKEND_PORT=8080
ENV VITE_BACKEND_HOST=${VITE_BACKEND_HOST}
ENV VITE_BACKEND_PORT=${VITE_BACKEND_PORT}

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .

RUN npm run build



FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf

COPY --from=builder /app/public /usr/share/nginx/html

EXPOSE 80

ENV VITE_KEYCLOAK_URL=undefined
ENV VITE_KEYCLOAK_REALM=undefined
ENV VITE_KEYCLOAK_CLIENT=undefined
ENV VITE_BACKEND_HOST=backend-service
ENV VITE_BACKEND_PORT=8080