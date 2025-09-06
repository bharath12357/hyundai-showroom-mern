import express from "express";
import cors from "cors";
import { v4 as uuid } from "uuid";

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Cars (8) ----------
const cars = [
  {
    id: "creta",
    name: "Hyundai Creta",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsT1GYUe-5vul2bhcZ7lA83D42ZIqDW3vJzw&s",
    mileage: "17–21 km/l",
    variant: "E / EX / S / SX / SX(O)",
    warranty: "3 yrs / 100,000 km",
    discount: "₹25,000",
    price: 1100000,
    features: ["Panoramic Sunroof", "6 Airbags", "Connected Car Tech"]
  },
  {
    id: "venue",
    name: "Hyundai Venue",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/141113/venue-exterior-right-front-three-quarter-16.jpeg?isig=0&q=80",
    mileage: "18–23 km/l",
    variant: "E / S / SX / SX(O)",
    warranty: "3 yrs / 100,000 km",
    discount: "₹15,000",
    price: 800000,
    features: ["Bluelink", "Wireless Charger", "LED Headlamps"]
  },
  {
    id: "verna",
    name: "Hyundai Verna",
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1736412929424/front-left-side-47.jpg",
    mileage: "18–20 km/l",
    variant: "S / SX / SX(O)",
    warranty: "3 yrs / 100,000 km",
    discount: "₹30,000",
    price: 1100000,
    features: ["ADAS", "Ventilated Seats", "Digital Cluster"]
  },
  {
    id: "tucson",
    name: "Hyundai Tucson",
    image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Tucson/Exterior/pc/Hyundai-tucson-suv-exterior-top-pc-1600x580.jpg",
    mileage: "12–15 km/l",
    variant: "Platinum / Signature",
    warranty: "3 yrs / 100,000 km",
    discount: "₹40,000",
    price: 2900000,
    features: ["ADAS Level 2", "AWD", "Powered Tailgate"]
  },
  {
    id: "i20",
    name: "Hyundai i20",
    image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/150603/i20-exterior-right-front-three-quarter-7.jpeg?isig=0&q=80",
    mileage: "19–21 km/l",
    variant: "Magna / Sportz / Asta",
    warranty: "3 yrs / 100,000 km",
    discount: "₹10,000",
    price: 700000,
    features: ["7 Airbags", "Cruise Control", "Touchscreen"]
  },
  {
    id: "exter",
    name: "Hyundai Exter",
    image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Exter/exterior/exterbig_pc_1.jpg",
    mileage: "19–25 km/l",
    variant: "EX / S / SX",
    warranty: "3 yrs / 100,000 km",
    discount: "₹8,000",
    price: 650000,
    features: ["Dashcam", "EV-like Console", "TPMS"]
  },
  {
    id: "alcazar",
    name: "Hyundai Alcazar",
    image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Alcazar/Gallery/alcazargallerybig2.jpg",
    mileage: "14–18 km/l",
    variant: "Prestige / Platinum / Signature",
    warranty: "3 yrs / 100,000 km",
    discount: "₹35,000",
    price: 1800000,
    features: ["6/7 Seater", "360° Camera", "Diesel/ Turbo Petrol"]
  },
  {
    id: "aura",
    name: "Hyundai Aura",
    image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/139133/aura-exterior-right-front-three-quarter-8.jpeg?isig=0&q=80",
    mileage: "18–20 km/l",
    variant: "E / S / SX",
    warranty: "3 yrs / 100,000 km",
    discount: "₹12,000",
    price: 650000,
    features: ["Projector Lamps", "Rear AC Vents", "Touchscreen"]
  }
];

app.get("/api/cars", (req, res) => res.json(cars));

// ---------- Transactions (in-memory) ----------
let transactions = [];

app.get("/api/transactions", (req, res) => res.json(transactions));

app.post("/api/transactions", (req, res) => {
  const { cart, contact, payment } = req.body;
  if (!Array.isArray(cart) || !contact || !payment) {
    return res.status(400).json({ error: "Invalid payload" });
  }
  const total = cart.reduce((sum, c) => sum + (c.price || 0), 0);
  const txn = {
    id: uuid(),
    date: new Date().toISOString(),
    cart,
    contact,
    payment,
    total
  };
  transactions.unshift(txn);
  res.json({ success: true, transaction: txn });
});

app.delete("/api/transactions/:id", (req, res) => {
  const { id } = req.params;
  transactions = transactions.filter(t => t.id !== id);
  res.json({ success: true });
});

app.delete("/api/transactions", (req, res) => {
  transactions = [];
  res.json({ success: true });
});

// Simulated pay endpoint
app.post("/api/pay", (req, res) => {
  // Always success for demo
  res.json({ success: true, ref: uuid() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running at http://localhost:${PORT}`));
