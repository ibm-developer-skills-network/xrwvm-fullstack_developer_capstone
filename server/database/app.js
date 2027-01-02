/*jshint esversion: 8 */
const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3030;
const mongoUrl = process.env.MONGO_URL || "mongodb://mongo_db:27017/dealershipsDB";

app.use(cors());
app.use(express.json());

const reviewsData = JSON.parse(fs.readFileSync("reviews.json", 'utf8'));
const dealershipsData = JSON.parse(fs.readFileSync("dealerships.json", 'utf8'));

mongoose.connect(mongoUrl).catch((error) => {
  console.error("Could not connect to MongoDB:", error.message);
});

const Reviews = require('./review');
const Dealerships = require('./dealership');

// Load the sample data only when the collections are empty, so that posted
// reviews are kept after a restart.
const loadSampleData = async () => {
  try {
    if (await Reviews.countDocuments() === 0) {
      await Reviews.insertMany(reviewsData.reviews);
    }
    if (await Dealerships.countDocuments() === 0) {
      await Dealerships.insertMany(dealershipsData.dealerships);
    }
  } catch (error) {
    console.error("Error initializing database:", error.message);
  }
};
loadSampleData();

app.get('/', async (req, res) => {
    res.send("Welcome to the Mongoose API");
});

app.get('/fetchReviews', async (req, res) => {
  try {
    const documents = await Reviews.find();
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching reviews' });
  }
});

app.get('/fetchReviews/dealer/:id', async (req, res) => {
  try {
    const documents = await Reviews.find({ dealership: req.params.id });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching reviews for dealer' });
  }
});

app.get('/fetchDealers', async (req, res) => {
  try {
    const documents = await Dealerships.find();
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dealers' });
  }
});

app.get('/fetchDealers/:state', async (req, res) => {
  try {
    const documents = await Dealerships.find({ state: req.params.state });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dealers by state' });
  }
});

app.get('/fetchDealer/:id', async (req, res) => {
  try {
    const document = await Dealerships.findOne({ id: req.params.id });
    res.json(document);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dealer details' });
  }
});

app.post('/insert_review', async (req, res) => {
  const data = req.body;

  try {
    const lastReview = await Reviews.findOne().sort({ id: -1 });
    const reviewDoc = new Reviews({
      "id": lastReview ? lastReview.id + 1 : 1,
      "name": data.name,
      "dealership": data.dealership,
      "review": data.review,
      "purchase": data.purchase,
      "purchase_date": data.purchase_date,
      "car_make": data.car_make,
      "car_model": data.car_model,
      "car_year": data.car_year
    });
    const savedReview = await reviewDoc.save();
    res.json(savedReview);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Error inserting review' });
  }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
