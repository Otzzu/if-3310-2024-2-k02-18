# FROM node:20-alpine AS build
# WORKDIR /app
# COPY package.json .
# RUN npm install
# COPY . .
# RUN npm run build

# FROM node:20-alpine
# WORKDIR /app
# RUN npm install -g serve
# COPY --from=build /app/dist /app/dist

# EXPOSE 5173
# CMD ["serve", "-s", "dist", "-l", "5173"]


FROM node:20-alpine3.20 As build

WORKDIR /usr/src/app

COPY package*.json package-lock.json ./

RUN npm ci

COPY ./ ./

RUN npm run build

FROM nginx:stable-alpine as production

COPY --from=build /usr/src/app/nginx /etc/nginx/conf.d

COPY --from=build /usr/src/app/dist/client /usr/share/nginx/html

EXPOSE 80

ENTRYPOINT ["nginx", "-g", "daemon off;"] 