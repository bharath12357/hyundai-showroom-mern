import express from "express";
import Transaction from "../models/Transaction.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const newTx = new Transaction(req.body);
    await newTx.save();
    res.json(newTx);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const txs = await Transaction.find();
    res.json(txs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/", async (req, res) => {
  try {
    await Transaction.deleteMany();
    res.json({ message: "All transactions deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
