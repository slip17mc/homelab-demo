FROM node:20-alpine
WORKDIR /app

# Instalar deps primero para aprovechar la cache de capas de Docker
COPY package*.json ./
RUN npm install --omit=dev

COPY . .

EXPOSE 3000
CMD ["node", "server.js"]
