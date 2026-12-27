# O Vaivém num alojamento: só o que o site usa, sem as ferramentas de preparar os mapas
FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
RUN mkdir -p guardado && chown -R node:node guardado
USER node
EXPOSE 3022
CMD ["node", "src/server.js"]
