// backend/routes/orders.js
const express = require("express");
const router = express.Router();

let orders = []; // in-memory orders

// GET all orders
router.get("/", (req, res) => {
  res.json(orders);
});

// POST new order
router.post("/", (req, res) => {
  // expected body: { customer: {name, phone, email}, paymentType, items: [...] }
  const payload = req.body;
  const newOrders = [];

  // allow multiple items
  if (Array.isArray(payload.items) && payload.items.length) {
    payload.items.forEach((it) => {
      const order = {
        id: Date.now() + Math.floor(Math.random() * 9999),
        date: new Date().toISOString(),
        customer: payload.customer || {},
        paymentType: payload.paymentType || "",
        item: it
      };
      orders.push(order);
      newOrders.push(order);
    });
  } else {
    const order = {
      id: Date.now() + Math.floor(Math.random() * 9999),
      date: new Date().toISOString(),
      customer: payload.customer || {},
      paymentType: payload.paymentType || "",
      item: payload.item || {}
    };
    orders.push(order);
    newOrders.push(order);
  }

  res.status(201).json(newOrders);
});

// DELETE single order
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  orders = orders.filter((o) => o.id !== id);
  res.json({ message: "Order removed" });
});

// DELETE all orders
router.delete("/", (req, res) => {
  orders = [];
  res.json({ message: "All orders cleared" });
});

module.exports = router;
