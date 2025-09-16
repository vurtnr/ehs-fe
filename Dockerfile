FROM nginx:1.13.7-alpine
COPY ${dist} /usr/share/nginx/html/admin
ADD ./start.sh /usr/local/
RUN chmod +x /usr/local/start.sh
ENTRYPOINT ["sh","-c","/usr/local/start.sh"]
