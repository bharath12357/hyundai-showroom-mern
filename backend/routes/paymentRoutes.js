import express from "express";
import Payment from "../models/Payment.js";

const router = express.Router();

// create payment (store only last 4 digits)
router.post("/", async (req, res) => {
  try {
    const { carName, price, name, contact, cardNumber } = req.body;
    if (!carName || !name || !contact) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const p = new Payment({
      carName,
      price,
      name,
      contact,
      cardLast4: cardNumber ? String(cardNumber).slice(-4) : undefined
    });
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save payment" });
  }
});

// get all payments
router.get("/", async (req, res) => {
  try {
    const payments = await Payment.find().sort({ date: -1 });
    res.json(payments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch payments" });
  }
});

export default router;
