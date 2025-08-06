# Etapa 1: Construir la aplicación React
FROM node:18 AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --no-progress --timeout=60000
COPY . .
RUN npm run build

# Etapa 2: Servir la aplicación con Nginx
FROM nginx:1.27.1-alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
