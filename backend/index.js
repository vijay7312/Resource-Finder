import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

/**
 * Restaurant search
 * dish + distance (km) + location
 */
app.get("/api/restaurants", async (req, res) => {
  const { dish } = req.query;

  // Dummy data for development
  const dummyRestaurants = [
    {
      name: "Paradise Biryani",
      address: "123 Main St, New York",
      status: "Open",
    },
    {
      name: "Mehfil Restaurant",
      address: "456 Elm St, New York",
      status: "Closed",
    },
    {
      name: "Pizza Palace",
      address: "789 Oak St, New York",
      status: "Open",
    },
    {
      name: "Biryani House",
      address: "101 Pine St, New York",
      status: "Open",
    },
    {
      name: "Italian Pizza",
      address: "202 Maple St, New York",
      status: "Open",
    },
  ];

  // Filter by dish if provided
  let results = dummyRestaurants;
  if (dish) {
    results = dummyRestaurants.filter(r =>
      r.name.toLowerCase().includes(dish.toLowerCase())
    );
  }

  res.json(results);
});

app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
