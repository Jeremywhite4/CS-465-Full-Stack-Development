## Travlr Getaways — CS-465 Full Stack Development

A full stack travel web application with a customer-facing site and a secure administrator side for managing trips. Built with MongoDB, Express/Node.js, Angular, and Handlebars.

## Architecture
I used two kinds of frontend. The customer site uses Express with Handlebars (server-side HTML), where the server builds a full page and sends it to the browser on each request. The admin side is an Angular single-page application (SPA) that loads once and updates only the parts of the page that change, which feels faster and more interactive. JavaScript is the underlying code that runs both the server logic and the browser interactivity.
The backend uses MongoDB (a NoSQL database) because it stores data as flexible documents that look like JSON. Trip data fits naturally into that format, it matches the JSON the frontend and backend already exchange, and it is easy to change the data shape later without redesigning tables.

## Functionality
JavaScript is a programming language that does work; JSON is just a text format for holding data. JSON ties the two ends together: the backend sends trip data to the frontend as JSON, and the frontend sends new or edited trips back to the backend as JSON, which is then saved to MongoDB.
I refactored by moving trip logic into shared API controllers so the code was not repeated, and by pulling trip data from the database instead of hard-coding it. On the Angular side I used reusable UI components. Reusable components mean less repeated code, a consistent look, easier updates, and faster development.

## Testing
The frontend and backend communicate through API endpoints, and each endpoint uses an HTTP method: GET to read, POST to create, PUT to update, and DELETE to remove. I tested each endpoint by sending requests and checking that the right data and database changes came back.
Security made testing harder. The GET (read) endpoints are public, but POST, PUT, and DELETE are protected — you must log in first. Logging in returns a JWT (token) that must be included on each protected request, so to test those I had to log in, get a token, and send it with the request; without a valid token the server rejects it.

## Reflection
This course helped me by giving me hands-on experience building a complete application from the database up to the user interface, which is what full stack developers do. I learned to build a Node/Express backend and REST API, work with a MongoDB database, build both server-rendered pages and an Angular SPA, pass data using JSON, and secure the app with login and JWT tokens. These skills make me a more marketable candidate because employers want developers who can work across the entire stack and build secure, maintainable applications.
