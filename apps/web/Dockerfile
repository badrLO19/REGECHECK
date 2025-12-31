FROM node:20-alpine
WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/web/package.json ./apps/web/package.json

RUN npm install -g npm@latest && npm install --workspaces

COPY apps/web ./apps/web

WORKDIR /app/apps/web
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "dev"]
