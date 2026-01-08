FROM nginx:alpine

# Hapus config default
RUN rm -rf /usr/share/nginx/html/*

# Copy file static ke nginx
COPY src/ /usr/share/nginx/html/

# Expose port 80
EXPOSE 80
