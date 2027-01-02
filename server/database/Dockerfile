FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev
COPY *.js data/dealerships.json data/reviews.json ./

EXPOSE 3030

CMD [ "node", "app.js" ]
