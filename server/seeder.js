const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const products = [
    {
        name: "Fresh Chakki Atta",
        category: "Wheat Flour",
        price: 450,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2944&auto=format&fit=crop",
        description: "Freshly stone-ground whole wheat flour for soft rotis.",
        countInStock: 50,
        rating: 4.8,
        numReviews: 12,
    },
    {
        name: "Broken Wheat (Dalia)",
        category: "Wellness",
        price: 80,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=2890&auto=format&fit=crop",
        description: "High-fiber broken wheat, perfect for healthy breakfast porridge.",
        countInStock: 30,
        rating: 4.6,
        numReviews: 8,
    },
    {
        name: "Semolina (Suji)",
        category: "Refined",
        price: 60,
        image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?q=80&w=2600&auto=format&fit=crop",
        description: "Premium quality semolina for making halwa and upma.",
        countInStock: 100,
        rating: 4.7,
        numReviews: 20,
    },
    {
        name: "Wheat Bran (Choker)",
        category: "Wellness",
        price: 40,
        image: "https://plus.unsplash.com/premium_photo-1671130295823-78f170465794?q=80&w=2600&auto=format&fit=crop",
        description: "Fiber-rich wheat bran, an essential addition to your daily diet.",
        countInStock: 80,
        rating: 4.5,
        numReviews: 5,
    },
    {
        name: "Fresh Maida",
        category: "Refined",
        price: 50,
        image: "https://images.unsplash.com/photo-1606859191214-25806e8e2423?q=80&w=2900&auto=format&fit=crop",
        description: "Finely milled refined wheat flour for bakery delights.",
        countInStock: 60,
        rating: 4.3,
        numReviews: 9,
    },
];

const Batch = require('./models/Batch');

const batches = [
    {
        batchCode: "BATCH001",
        millingDate: new Date("2025-10-01"),
        origin: "Sehore, MP",
        farmerName: "Ram Lal",
        expiryDate: new Date("2026-01-01"),
        labReportUrl: "#"
    },
    {
        batchCode: "BATCH002",
        millingDate: new Date("2025-10-05"),
        origin: "Punjab",
        farmerName: "Gurpreet Singh",
        expiryDate: new Date("2026-02-01"),
        labReportUrl: "#"
    }
];

const importData = async () => {
    try {
        await Product.deleteMany();
        await Batch.deleteMany();

        await Product.insertMany(products);
        await Batch.insertMany(batches);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
