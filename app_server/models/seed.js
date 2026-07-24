const mongoose = require('mongoose');
const Trip = require('./travlr');
const fs = require('fs');
const path = require('path');

// Read seed data
const tripsDataPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
const trips = JSON.parse(fs.readFileSync(tripsDataPath, 'utf8'));

// Database connection
const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

mongoose.connect(dbURI, {});

mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
  console.log('Mongoose connection error: ' + err);
});

// Seed the database
const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

seedDB().then(() => {
  console.log('Database seeded successfully');
  mongoose.connection.close();
}).catch((err) => {
  console.log('Error seeding database: ' + err);
  mongoose.connection.close();
});
