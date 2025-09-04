# Use Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install --only=production

# Copy source code
COPY server.js ./

# Expose API port
EXPOSE 4000

# Run app
CMD ["node", "server.js"]
