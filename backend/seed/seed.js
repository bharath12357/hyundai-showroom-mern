import mongoose from "mongoose";
import dotenv from "dotenv";
import Car from "./models/Car.js";

dotenv.config();

const cars = [
  {
    name: "Hyundai Creta",
    price: 1500000,
    warranty: "5 Years / 1,40,000 km",
    mileage: "17 kmpl",
    variant: "Petrol / Diesel",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsT1GYUe-5vul2bhcZ7lA83D42ZIqDW3vJzw&s"
  },
  {
    name: "Hyundai Venue",
    price: 1200000,
    warranty: "3 Years / 1,00,000 km",
    mileage: "18 kmpl",
    variant: "Petrol / Diesel",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/141113/venue-exterior-right-front-three-quarter-16.jpeg?isig=0&q=80"
  },
  {
    name: "Hyundai Verna",
    price: 1400000,
    warranty: "5 Years / 1,40,000 km",
    mileage: "19 kmpl",
    variant: "Petrol",
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1736412929424/front-left-side-47.jpg"
  },
  {
    name: "Hyundai Tucson",
    price: 2800000,
    warranty: "5 Years / 1,50,000 km",
    mileage: "15 kmpl",
    variant: "Petrol / Diesel",
    image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Tucson/Exterior/pc/Hyundai-tucson-suv-exterior-top-pc-1600x580.jpg"
  },
  {
    name: "Hyundai i20",
    price: 900000,
    warranty: "3 Years / 1,00,000 km",
    mileage: "20 kmpl",
    variant: "Petrol / Diesel",
    image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/150603/i20-exterior-right-front-three-quarter-7.jpeg?isig=0&q=80"
  },
  {
    name: "Hyundai Exter",
    price: 800000,
    warranty: "3 Years / 1,00,000 km",
    mileage: "19 kmpl",
    variant: "Petrol",
    image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Exter/exterior/exterbig_pc_1.jpg"
  },
  {
    name: "Hyundai Alcazar",
    price: 2000000,
    warranty: "5 Years / 1,50,000 km",
    mileage: "16 kmpl",
    variant: "Petrol / Diesel",
    image: "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Alcazar/Gallery/alcazargallerybig2.jpg"
  },
  {
    name: "Hyundai Aura",
    price: 700000,
    warranty: "3 Years / 1,00,000 km",
    mileage: "21 kmpl",
    variant: "Petrol / CNG",
    image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/139133/aura-exterior-right-front-three-quarter-8.jpeg?isig=0&q=80"
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    await Car.deleteMany();
    await Car.insertMany(cars);

    console.log("✅ Data Imported Successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error importing data:", error);
    process.exit(1);
  }
};

seedData();
