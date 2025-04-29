FROM node:20

# Set the working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the app
COPY . .

# Expose the React app port (default is 3000)
EXPOSE 3000

# Start the React dev server
CMD ["npm", "start"]
