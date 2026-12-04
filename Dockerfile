FROM node:24-alpine
RUN corepack enable
WORKDIR /app
EXPOSE 5173