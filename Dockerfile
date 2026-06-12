FROM nginx:alpine

# Copy all files from the current directory to the Nginx html folder
COPY . /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Start Nginx when the container starts
CMD ["nginx", "-g", "daemon off;"]
