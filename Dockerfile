FROM node:18-alpine

# Set node environment to production
ENV NODE_ENV=production

# Create app directory
WORKDIR /app

# Copy package files first for caching
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy application source and change ownership to unprivileged node user
COPY --chown=node:node . .

# Use non-root node user
USER node

# Expose port
EXPOSE 5000

# Start server
CMD [ "node", "server.js" ]
