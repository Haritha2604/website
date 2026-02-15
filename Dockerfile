# Use an official Node.js 22 image as a build stage
FROM node:22 AS builder

# Set the working directory in the container
WORKDIR /app

# Copy only package.json and package-lock.json for dependency installation
COPY package*.json ./

# Install dependencies
RUN npm ci --legacy-peer-deps

# Copy the rest of the application code to the working directory
COPY . .

# Set environment variable for production
ENV NODE_ENV=production

# Build the Next.js application
RUN npm run build

# ---- Runtime Stage ----
# Use a lighter version of Node.js for the runtime environment
FROM node:22-slim AS runner

# Set the working directory in the container
WORKDIR /app

# Copy only the necessary files from the builder stage
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/public ./public

# Expose the port the app runs on (default is 3000)
EXPOSE 3000

# Start the Next.js application
CMD ["npm", "run", "start"]
