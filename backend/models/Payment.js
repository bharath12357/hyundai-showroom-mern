import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  carName: String,
  price: Number,
  name: String,
  contact: String,
  cardLast4: String,
  date: { type: Date, default: Date.now }
});

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
