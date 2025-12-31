FROM node:20-alpine
WORKDIR /app

# Copy workspace manifests
COPY package.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/api/package.json ./apps/api/package.json

RUN npm install -g npm@latest && npm install --workspaces

# Copy API source
COPY apps/api ./apps/api

WORKDIR /app/apps/api
RUN npm run build
EXPOSE 3001
CMD ["npm", "run", "start:dev"]
