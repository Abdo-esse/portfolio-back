# Étape 1 : Build de l'application
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install  --legacy-peer-deps

COPY . .

EXPOSE 4000

CMD ["npm", "run", "dev"]
