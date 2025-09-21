# Use official Node.js LTS image
FROM node:22

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project
COPY . .

# Expose port 5000
EXPOSE 5000

# Set environment variables (can override in docker run)
ENV PORT=5000

# Start the server
CMD ["npm", "start"]
