FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY src ./src
ARG APP_VERSION=1.0.0
ENV APP_VERSION=${APP_VERSION}
ENV PORT=3000
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "src/server.js"]
