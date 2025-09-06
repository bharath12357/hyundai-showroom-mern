import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from '../models/Car.js';

dotenv.config();

const cars = [
  {
    name: "Hyundai Creta",
    variant: "SX(O) Turbo",
    mileage: "17 km/l",
    features: ["Panoramic Sunroof", "ADAS", "Bose Speakers"],
    discount: "₹50,000",
    warranty: "5 Years / 1,40,000 km",
    price: 1500000,
    image: "https://link-to-creta-image"
  },
  {
    name: "Hyundai Venue",
    variant: "SX(O) DCT",
    mileage: "18.5 km/l",
    features: ["Connected Car Tech", "Cruise Control"],
    discount: "₹40,000",
    warranty: "5 Years / 1,40,000 km",
    price: 1200000,
    image: "https://link-to-venue-image"
  }
  // Add 5 more cars...
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Car.deleteMany();
  await Car.insertMany(cars);
  console.log("✅ Cars seeded");
  process.exit();
});
