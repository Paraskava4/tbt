# Use the official Node.js image as a base image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and yarn.lock files to the working directory
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy the rest of the Next.js application code to the container
COPY . .

# Build the Next.js application
RUN yarn build

# Expose the port the app will run on
EXPOSE 3000

# Start the Next.js application in production mode
CMD ["yarn", "start"]
