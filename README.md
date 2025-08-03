[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/vfKrPwQS)
# Automatic Stock Trader
## CS 445 Final Project
### Spring 2025

### Team: Team 10
Alex Carmona, Matthew Almanzar, Daniel Zheng

## Getting Started
Our project is an automated stock trader. The goal is to make stock trading easy for an inexperienced user. We achieve this by implementing a trading algorithm that trades for the user through their Alpaca trading account. Currently the app conducts trades using Alpaca paper trading accounts. Users need to signup and login before being able to use all functionalities of the app. The app features a stock search function for getting stock quotes as well as the option to manually buy and sell stock.

## Features

- User authentication with signup and login  
- Real-time stock quote search functionality  
- Manual buy and sell of stocks using Alpaca paper trading API  
- Portfolio management with trade history tracking  
- Responsive user interface built with React  
- Backend RESTful API using Node.js, Express, and MongoDB  
- Dockerized services for consistent local development environment  


### Roadmap - Phase 2 features

- [ ] Integrate AI features, such as stock recommendations and AI doing research for you
- [ ] Add a dashboard containing all of your stocks, can choose which to display 
- [ ] Display history of stock prices, ones you have invested in and also any you look up
      
  >>
  
## SRS
[Document](https://docs.google.com/document/d/1qOtFqESJvwqKg-DhU-7nrolY_PHR2dsAs9u3eJ60XCY/edit?tab=t.0)
  
### Prerequisites
* [Docker](https://www.docker.com/)
* [Node.js](https://nodejs.org/en) - latest version
* [MongoDB](https://www.mongodb.com/try/download/community) - latest version

### Installing

1. Clone the Repository

   ```bash
   git clone https://github.com/dzheng47/automated-stock-trader.git
   cd automated-stock-trader
   ```

2. Install Prerequisites
   Ensure you have the following installed on your system:

   * [Docker](https://www.docker.com/) (optional, for containerized setup)
   * [Node.js](https://nodejs.org/en/) (version 16.x or higher)
   * [MongoDB](https://www.mongodb.com/try/download/community) (if not using Docker)

3. Set Up Environment Variables
   Create a `.env` file in both `./src/server` and `./src/engine` directories.
   Add the following variables to **both** `.env` files, replacing the placeholders with your actual credentials:

   ```
   MONGO_URI=your-mongodb-uri
   JWT_SECRET=your-jwt-secret
   ALPACA_API_KEY=your-alpaca-api-key
   ALPACA_SECRET_KEY=your-alpaca-secret-key
   ```

4. Install Dependencies
   Run `npm install` in each of the following directories:

   * `client`
   * `engine`
   * `server`

   Example:

   ```bash
   cd client
   npm install

   cd ../engine
   npm install

   cd ../server
   npm install
   ```      
4. Install dependencies
npm install in client, engine, and server

5. Run the application
Using Docker: docker-compose up      
Without docker: cd server npm start, cd client npm start      
If using docker, open Docker Desktop before running command      

6. Access the application
Go to http://localhost:3000 on a browser to access frontend

7. Verify setup
Sign up for an account and log in and provide an api key for alpaca. You should now be able to trade!

8. Closing the application
Use Ctrl+C command in terminal to stop docker      
Then run the following in terminal: docker compose down      

## Built With

Backend
* Node.js - JavaScript Runtime
* Express.js - Web framework for building APIs
* Mongoose: MongoDB object modeling tool.
* dotenv: Environment variable management.
* bcryptjs: Password hashing.
* jsonwebtoken: JSON Web Token for authentication.
* axios: HTTP client for API requests.
* @alpacahq/alpaca-trade-api: Alpaca trading API integration.
* cors: Cross-Origin Resource Sharing middleware.
* Jest: JavaScript testing framework.
* nock: JS testing module for mock external API requests
* supertest: JS testing module

FrontEnd
* React: JavaScript library for building user interfaces.
* React Router DOM: Routing for React applications.
* axios: HTTP client for API requests.
* @testing-library/react: Testing utilities for React.

## License
MIT License

Copyright (c) 2025 Alex Carmona, Matthew Almanzar, Daniel Zheng

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Acknowledgments
Special thanks to Professor Moore for providing valuable guidance and acting as our project client, which helped shape the development and real-world applicability of this project.

Thanks to AI-powered tools and online resources that supported our learning and development process.