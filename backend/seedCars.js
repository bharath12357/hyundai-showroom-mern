import mongoose from "mongoose";
import dotenv from "dotenv";
import Car from "./models/Car.js";

dotenv.config();

const cars = [
  { name: "Hyundai Creta", image: "", mileage: "17 kmpl", variant: "Petrol SX", discount: "₹50,000", warranty: "5 yrs / 1,40,000 km", price: 1500000, features: ["ABS","Airbags","Sunroof"] },
  { name: "Hyundai Venue", image: "", mileage: "18.5 kmpl", variant: "Diesel SX", discount: "₹40,000", warranty: "3 yrs / 1,00,000 km", price: 1200000, features: ["Touchscreen","Camera"] },
  { name: "Hyundai i20", image: "", mileage: "20 kmpl", variant: "Sportz Petrol", discount: "₹30,000", warranty: "3 yrs / 1,00,000 km", price: 900000, features: ["Alloy Wheels","CarPlay"] },
  { name: "Hyundai Alcazar", image: "", mileage: "16 kmpl", variant: "7-Seater", discount: "₹60,000", warranty: "5 yrs / 1,50,000 km", price: 2000000, features: ["360 Camera","Ventilated Seats"] },
  { name: "Hyundai Verna", image: "", mileage: "19 kmpl", variant: "Petrol SX(O)", discount: "₹45,000", warranty: "5 yrs / 1,40,000 km", price: 1600000, features: ["ADAS","LED Headlamps"] },
  { name: "Hyundai Tucson", image: "", mileage: "15 kmpl", variant: "Diesel 4WD", discount: "₹80,000", warranty: "5 yrs / 1,50,000 km", price: 2800000, features: ["4WD","Lane Assist"] },
  { name: "Hyundai Aura", image: "", mileage: "21 kmpl", variant: "Petrol SX+", discount: "₹25,000", warranty: "3 yrs / 1,00,000 km", price: 800000, features: ["Rear AC","Touchscreen"] },
  { name: "Hyundai Exter", image: "", mileage: "19 kmpl", variant: "Petrol AMT", discount: "₹20,000", warranty: "3 yrs / 1,00,000 km", price: 750000, features: ["Dashcam","TPMS"] }
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Car.deleteMany({});
    await Car.insertMany(cars);
    console.log("✅ Seeded cars");
    process.exit(0);
  } catch (e) {
    console.error("❌ Seed error", e);
    process.exit(1);
  }
})();
