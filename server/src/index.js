import 'dotenv/config';
import express from 'express';import cors from 'cors';import helmet from 'helmet';import morgan from 'morgan';import rateLimit from 'express-rate-limit';
import {connectDB} from './config/db.js';
import authRoutes from './routes/auth.js';import productRoutes from './routes/products.js';import wishlistRoutes from './routes/wishlist.js';import orderRoutes from './routes/orders.js';import adminRoutes from './routes/admin.js';
const app=express();
const allowedOrigins = [
  'http://localhost:5173',
  'https://smartshop-website.onrender.com',
  ...(process.env.CLIENT_URL || '').split(',').map(value => value.trim()).filter(Boolean)
];
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    // Allow server-to-server requests and explicitly configured browser origins.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS blocked origin: ${origin}`));
  }
}));
app.use(express.json({limit:'1mb'}));app.use(morgan('dev'));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,max:100}),authRoutes);
app.use('/api/products',productRoutes);app.use('/api/wishlist',wishlistRoutes);app.use('/api/orders',orderRoutes);app.use('/api/admin',adminRoutes);
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'SmartShop API'}));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Internal server error'});});
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SmartShop API is running 🚀",
    status: "Healthy"
  });
});
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    database: "Connected",
    message: "Server is healthy"
  });
});
const port=process.env.PORT||5000;
connectDB().then(()=>app.listen(port, '0.0.0.0', ()=>console.log(`SmartShop API running on ${port}`))).catch(e=>{console.error(e);process.exit(1);});
