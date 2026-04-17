"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const mongoose_1 = __importDefault(require("mongoose"));
const Product_1 = __importDefault(require("./models/Product"));
const User_1 = __importDefault(require("./models/User"));
const products = [
    {
        title: "iPhone 15 Pro",
        price: 999,
        description: "The latest iPhone with titanium design and A17 Pro chip.",
        thumbnail: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500",
        category: "smartphones",
        stock: 50,
        rating: 4.8,
        images: ["https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800"]
    },
    {
        title: "MacBook Air M2",
        price: 1199,
        description: "Strikingly thin design and supercharged by M2 chip.",
        thumbnail: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500",
        category: "laptops",
        stock: 30,
        rating: 4.9,
        images: ["https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800"]
    },
    {
        title: "Sony WH-1000XM5",
        price: 348,
        description: "Industry leading noise canceling headphones.",
        thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        category: "audio",
        stock: 100,
        rating: 4.7,
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"]
    },
    {
        title: "Samsung Galaxy S23 Ultra",
        price: 1199,
        description: "The ultimate Android experience with S Pen.",
        thumbnail: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=500",
        category: "smartphones",
        stock: 40,
        rating: 4.7,
        images: ["https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=800"]
    },
    {
        title: "Dell XPS 13",
        price: 1099,
        description: "The most powerful 13-inch laptop in its class.",
        thumbnail: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
        category: "laptops",
        stock: 25,
        rating: 4.6,
        images: ["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800"]
    },
    {
        title: "iPad Pro M2",
        price: 799,
        description: "The ultimate iPad experience with the M2 chip.",
        thumbnail: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
        category: "tablets",
        stock: 15,
        rating: 4.9,
        images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800"]
    },
    {
        title: "Logitech MX Master 3S",
        price: 99,
        description: "An iconic mouse remastered for even more precision and comfort.",
        thumbnail: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
        category: "accessories",
        stock: 200,
        rating: 4.8,
        images: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800"]
    }
];
const seedData = async () => {
    try {
        const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecom-demo';
        await mongoose_1.default.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding...');
        await Product_1.default.deleteMany({});
        await Product_1.default.insertMany(products);
        console.log('Products seeded successfully!');
        // Create an admin user if not exists
        const adminExists = await User_1.default.findOne({ role: 'ADMIN' });
        if (!adminExists) {
            const admin = new User_1.default({
                username: 'emilys',
                email: 'emily.smith@x.dummyjson.com',
                password: 'emilyspass',
                firstName: 'Emily',
                lastName: 'Smith',
                role: 'ADMIN',
                gender: 'female',
                image: 'https://dummyjson.com/icon/emilys/128'
            });
            await admin.save();
            console.log('Admin user seeded (emilys / emilyspass)');
        }
        // Create a regular user
        const userExists = await User_1.default.findOne({ role: 'USER' });
        if (!userExists) {
            const user = new User_1.default({
                username: 'johnd',
                email: 'john.doe@example.com',
                password: 'johnpassword',
                firstName: 'John',
                lastName: 'Doe',
                role: 'USER',
                gender: 'male',
                image: 'https://dummyjson.com/icon/johndoe/128'
            });
            await user.save();
            console.log('Regular user seeded (johnd / johnpassword)');
        }
        await mongoose_1.default.disconnect();
        console.log('Seeding complete and disconnected.');
    }
    catch (err) {
        console.error('Error seeding data:', err);
        process.exit(1);
    }
};
seedData();
