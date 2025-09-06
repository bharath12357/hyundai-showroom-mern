// backend/models/Car.js
import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  name: String,
  price: Number,
  mileage: String,
  warranty: String,
  discount: String,
  variant: String,
  image: String,
  details: String
}, { timestamps: true });

export default mongoose.model("Car", carSchema);
