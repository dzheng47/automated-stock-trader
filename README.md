[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/vfKrPwQS)
# Automatic Stock Trader
## CS 445 Final Project
### Spring 2025

### Team: Team 10
Alex Carmona, Matthew Almanzar, Daniel Zheng

## Getting Started
Our project is an automated stock trader. The goal is to make stock trading easy for an inexperienced user. We achieve this by implementing a trading algorithm that trades for the user through their Alpaca trading account. Currently the app conducts trades using Alpaca paper trading accounts. Users need to signup and login before being able to use all functionalities of the app. The app features a stock seach function for getting stock quotes as well as the option to manually buy and sell stock.

### Roadmap
  <<
A list of features, function or non-functional, you would like to add in the future if you had time, i.e. Phase 2 stuff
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
* <<any additional software. Be specific about versions.>>

### Installing
<<
 A step by step series of examples that tell you how to get a development env running
Clearly outline each step and repeat until the environment is set up.
End with an example of getting some output from the system, such as a menu or prompt
>>
1. Clone the Repository
   ```bash
   git clone https://github.com/your-repo/portfolio-team10.git
   cd portfolio-team10
2. Install Prerequisites

Ensure you have Docker installed on your system.
Install Node.js (version 16.x or higher) from Node.js Downloads.
Install MongoDB (if not using Docker) from MongoDB Downloads.

3. Set Up Environment Variables

Create a .env file in the root directory.
Add the following variables (replace placeholders with actual values):
MONGO_URI=<your-mongodb-uri>
JWT_SECRET=<your-jwt-secret>
ALPACA_API_KEY=<your-alpaca-api-key>
ALPACA_SECRET_KEY=<your-alpaca-secret-key>

4. Install dependencies
npm install in client and server

5. Run the application
Using Docker: docker-compose up
Without docker: cd server npm start, cd client npm start

6. Access the application
Go to http://localhost:3000 to access frontend

7. Verify setup
Sign up for an account and log in and provide an api key for alpaca. You should now be able to trade!

## Built With
 << list all frameworks and modules used here >>
* [requests](https://docs.python-requests.org/en/latest/user/quickstart/#make-a-request) - request for humans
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

FrontEnd
* React: JavaScript library for building user interfaces.
* React Router DOM: Routing for React applications.
* axios: HTTP client for API requests.
* @testing-library/react: Testing utilities for React.

## License
<< Add a [license](https://choosealicense.com/) >>

## Acknowledgments
* Thank you Chatgpt for teaching us a majority of the tools we used in this project

