FROM node:22.20.0-alpine

WORKDIR /app

COPY package*.json ./

ENV NPM_CONFIG_UPDATE_NOTIFIER=false
ENV NPM_CONFIG_FUND=false
RUN npm install --loglevel=error

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
