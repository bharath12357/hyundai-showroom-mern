// backend/models/Transaction.js
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  items: [{ name: String, price: Number, image: String, mileage: String, warranty: String }],
  total: Number,
  paymentType: String,
  paymentMeta: Object,
  customer: { name: String, phone: String, email: String, address: String },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Transaction", transactionSchema);
