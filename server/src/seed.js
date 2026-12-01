import 'dotenv/config';import mongoose from 'mongoose';import bcrypt from 'bcryptjs';import {connectDB} from './config/db.js';import User from './models/User.js';import Product from './models/Product.js';
const products=[
 ['Aura Wireless Headphones','Audio',3499,4999,24,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900','Immersive sound, soft-touch cushions and a 30-hour battery.'],
 ['Studio Everyday Backpack','Accessories',2199,2799,18,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900','A clean, durable everyday carry with smart organisation.'],
 ['Minimal Ceramic Desk Lamp','Home',1899,2499,15,'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900','Warm ambient lighting with a sculptural silhouette.'],
 ['Chrono Steel Watch','Accessories',5299,6999,10,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900','A refined stainless-steel watch for every day.'],
 ['Everyday Running Shoes','Fashion',3999,4999,22,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900','Lightweight cushioning and a breathable engineered upper.'],
 ['Portable Bluetooth Speaker','Audio',2799,3499,30,'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900','Room-filling sound in a compact portable design.'],
 ['Modern Lounge Chair','Home',8999,10999,6,'https://images.unsplash.com/photo-1503602642458-232111445657?w=900','A timeless accent chair with considered proportions.'],
 ['Smart Fitness Band','Electronics',2499,3299,28,'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=900','Track daily movement, sleep and training sessions.']
];
await connectDB();
await User.deleteOne({email:'admin@smartshop.com'});
await User.create({name:'SmartShop Admin',email:'admin@smartshop.com',password:await bcrypt.hash('Admin@12345',12),role:'admin'});
for(const [name,category,price,compareAtPrice,stock,image,description] of products){
 const slug=name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
 await Product.findOneAndUpdate({slug},{name,slug,category,price,compareAtPrice,stock,images:[image],description,featured:price>3000},{upsert:true,new:true,setDefaultsOnInsert:true});
}
console.log('Seed complete. Admin: admin@smartshop.com / Admin@12345');await mongoose.disconnect();
