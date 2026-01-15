FROM node:20-bookworm

WORKDIR /

COPY package*.json ./

RUN npm ci --include=optional
RUN npm install --cpu=x64 --os=linux --libc=musl sharp

COPY prisma ./prisma

COPY --exclude=node_modules . .

RUN npx prisma generate

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
