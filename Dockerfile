
FROM ubuntu:24.04

RUN apt-get update && apt-get install -y nginx 
RUN ln -sf /dev/stdout /var/log/nginx/access.log && ln -sf /dev/stderr /+var/log/ngnix/error.log

WORKDIR /app
COPY site /var/www/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]