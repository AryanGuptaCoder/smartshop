import {Router} from 'express';
import User from '../models/User.js';import Product from '../models/Product.js';import Order from '../models/Order.js';
import {protect,adminOnly} from '../middleware/auth.js';
const router=Router();router.use(protect,adminOnly);
router.get('/stats',async(req,res)=>{
 const [products,customers,orders,revenue,latestOrders]=await Promise.all([
  Product.countDocuments({active:true}),User.countDocuments({role:'customer'}),Order.countDocuments(),
  Order.aggregate([{$match:{orderStatus:{$ne:'Cancelled'}}},{$group:{_id:null,total:{$sum:'$total'}}}]),
  Order.find().populate('user','name email').sort({createdAt:-1}).limit(6)
 ]);
 res.json({stats:{products,customers,orders,revenue:revenue[0]?.total||0},latestOrders});
});
router.get('/customers',async(req,res)=>{const customers=await User.find({role:'customer'}).select('name email phone createdAt').sort({createdAt:-1});res.json({customers});});
export default router;
