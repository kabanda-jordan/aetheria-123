const Product = require('./models/productModel');
const connectDB = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();
connectDB();

const products = [
    {
        name: "Aetheria Chronograph",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
        description: "A precision-engineered timepiece featuring a minimalist sapphire dial and Italian leather strap. Perfect for the modern professional.",
        brand: "Aetheria",
        category: "Watches",
        price: 249.99,
        countInStock: 10,
        rating: 4.5,
        numReviews: 12,
    },
    {
        name: "Lumina Smart Lamp",
        image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800",
        description: "Intelligent ambient lighting with voice control and 16 million colors to suit any mood or workspace.",
        brand: "Lumina",
        category: "Home Decor",
        price: 89.00,
        countInStock: 7,
        rating: 4.0,
        numReviews: 8,
    },
    {
        name: "SonicWave ANC Headphones",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
        description: "Industry-leading noise cancellation combined with high-fidelity audio for an immersive listening experience.",
        brand: "SonicWave",
        category: "Electronics",
        price: 329.50,
        countInStock: 5,
        rating: 4.8,
        numReviews: 15,
    },
    {
        name: "Vertex Mechanical Keyboard",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800",
        description: "Tactile, responsive, and customizable. Built for creators and gamers who demand the best.",
        brand: "Vertex",
        category: "Electronics",
        price: 159.00,
        countInStock: 15,
        rating: 4.7,
        numReviews: 20,
    },
    {
        name: "Oasis Ceramic Diffuser",
        image: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?auto=format&fit=crop&q=80&w=800",
        description: "Elegant stone-crafted diffuser that gently scent your home with pure essential oils.",
        brand: "Oasis",
        category: "Home Decor",
        price: 65.00,
        countInStock: 20,
        rating: 4.2,
        numReviews: 10,
    }
];

const importData = async () => {
    try {
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
