# Use official lightweight Nginx image
FROM nginx:alpine

# Set working directory inside container
WORKDIR /usr/share/nginx/html

# Copy application files into container
COPY ./src /usr/share/nginx/html

# Expose port 80
EXPOSE 80