FROM node:24-alpine AS build

WORKDIR /tabios_christopher_final_site

COPY package*.json ./
COPY lib/ ./lib/

RUN npm ci

COPY . .

RUN npm run build

FROM nginx:alpine

WORKDIR /tabios_christopher_final_site

COPY --from=build /tabios_christopher_final_site/build ./

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5575

CMD ["nginx", "-g", "daemon off;"]