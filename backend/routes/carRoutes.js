import express from "express";
import Car from "../models/Car.js";

const router = express.Router();

// Get all cars
router.get("/", async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
});

// Seed cars (only once)
router.post("/seed", async (req, res) => {
  const sampleCars = [
    { name: "Hyundai i20", price: 800000, mileage: "20 kmpl", warranty: "3 years", discount: "5%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/i20-exterior-right-front-three-quarter-5.jpeg" },
    { name: "Hyundai Creta", price: 1500000, mileage: "17 kmpl", warranty: "5 years", discount: "7%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/creta-exterior-right-front-three-quarter.jpeg" },
    { name: "Hyundai Venue", price: 1200000, mileage: "18 kmpl", warranty: "5 years", discount: "6%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/venue-exterior-right-front-three-quarter.jpeg" },
    { name: "Hyundai Verna", price: 1400000, mileage: "19 kmpl", warranty: "5 years", discount: "8%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/verna-exterior-right-front-three-quarter.jpeg" },
    { name: "Hyundai Alcazar", price: 1800000, mileage: "16 kmpl", warranty: "5 years", discount: "10%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/alcazar-exterior-right-front-three-quarter.jpeg" },
    { name: "Hyundai Tucson", price: 2500000, mileage: "15 kmpl", warranty: "5 years", discount: "9%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/tucson-exterior-right-front-three-quarter.jpeg" },
    { name: "Hyundai Exter", price: 700000, mileage: "21 kmpl", warranty: "3 years", discount: "4%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/exter-exterior-right-front-three-quarter.jpeg" },
    { name: "Hyundai Kona Electric", price: 2300000, mileage: "450 km/charge", warranty: "8 years", discount: "12%", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/40045/kona-exterior-right-front-three-quarter.jpeg" },
  ];

  await Car.deleteMany();
  await Car.insertMany(sampleCars);
  res.json({ message: "Cars seeded successfully" });
});

export default router;
