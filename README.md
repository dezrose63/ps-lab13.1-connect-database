<img width="250" height="50" alt="image" src="https://github.com/user-attachments/assets/38f3794e-58c4-4b3d-a31e-4ef089121296" />

#  Per Scholas Software Engineer Bootcamp Lab 13.1

## Do you want to get ***free*** tech training from Per Scholas? 

## [Click Here to find out how!](https://perscholas.referralrock.com/l/7MIDHLPB/) 

*************************************************************************************************************

# Module 13 Lab 1: Connecting a Database

## Scenario
You are a backend developer at a startup that is building a new social media platform. Your first major task is to establish the core infrastructure for the application. This involves setting up a production-ready database on MongoDB Atlas and creating a simple Node.js/Express application that can successfully connect to it. This initial setup is critical for all future development on the platform.

## Learning Objectives
By the end of this activity, you will have demonstrated your ability to:

## Set up a new project on MongoDB Atlas.
Configure a new database cluster for a production environment.
Create a database user with appropriate permissions.
Connect a Node.js/Express application to the Atlas cluster.
Secure the database connection string using environment variables.

# Instructions

## Task 1: Set Up the MongoDB Atlas Cluster
Navigate to MongoDB Atlas  and sign in or create a new account.
Create a new project in your organization.
Build a new database cluster using the free “M0” tier.
Create a new database user with a secure password. Grant this user the “Read and write to any database” permission.
Configure network access to allow connections from anywhere. For a real production database, you would restrict this to specific IP addresses, but for this exercise, allowing access from 0.0.0.0/0 is acceptable.
Once the cluster is deployed, find and copy the connection string for your application.


## Task 2: Set Up the Node.js/Express Project

- Create a new directory for your project (e.g., social-media-api).
- Initialize a new Node.js project with npm init -y.
- Install the necessary packages: express, mongodb, and dotenv.
- Create a .gitignore file and add node_modules/ and .env to it.
- Create a .env file and add your MongoDB Atlas connection string to it. Be sure to replace <password> with the actual password you created.
- MONGO_URI="your_connection_string_goes_here"

## Task 3: Build the Express Application

- Create a file named server.js.
- In server.js, build a simple Express application that connects to your MongoDB database. The server should:
  - Require express, mongodb, and dotenv.
  - Load environment variables from the .env file.
  - Create an Express app instance.
  - Define a port (e.g., 3001).
  - Use the MongoClient to connect to the database using the URI from your environment variables.
  - Create a single GET route at / that, upon a successful database connection, sends back a JSON response: { message: "Successfully connected to the database!" }.
  - If the connection fails, it should send a 500 status code with a message: { message: "Failed to connect to the database." }.
- Start the server.
  
## Submission Instructions

- Ensure your server.js file correctly connects to the database and your connection string is properly secured in the .env file.
- Verify that your server runs without errors using node server.js.
- Test your server by visiting http://localhost:3001/ in your browser or using a tool like Postman. You should see the success message.
- Submit a link to a GitHub repository containing your project files. Do not include your .env file in the repository.


