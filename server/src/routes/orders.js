import {Router} from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import {protect,adminOnly} from '../middleware/auth.js';
const router=Router();router.use(protect);
router.post('/',async(req,res)=>{
 try{
  const {items,shippingAddress,paymentMethod='COD'}=req.body;
  if(!Array.isArray(items)||!items.length||!shippingAddress?.line1||!shippingAddress?.phone) return res.status(400).json({message:'Cart and complete shipping address are required'});
  const ids=items.map(i=>i.product);const products=await Product.find({_id:{$in:ids},active:true});
  if(products.length!==items.length) return res.status(400).json({message:'One or more products are unavailable'});
  const lines=[];
  for(const item of items){const p=products.find(x=>x._id.toString()===item.product);const qty=Math.max(1,Math.floor(Number(item.quantity)||1));if(p.stock<qty)return res.status(400).json({message:`Insufficient stock for ${p.name}`});lines.push({product:p._id,name:p.name,image:p.images[0]||'',price:p.price,quantity:qty});}
  const subtotal=lines.reduce((s,i)=>s+i.price*i.quantity,0),shipping=subtotal>=999?0:79,tax=Math.round(subtotal*.05*100)/100,total=subtotal+shipping+tax;
  for(const line of lines)await Product.findByIdAndUpdate(line.product,{$inc:{stock:-line.quantity}});
  const order=await Order.create({user:req.user._id,items:lines,shippingAddress,paymentMethod,paymentStatus:paymentMethod==='TEST_CARD'?'paid':'pending',subtotal,shipping,tax,total});
  res.status(201).json({order});
 }catch(e){res.status(400).json({message:e.message});}
});
router.get('/mine',async(req,res)=>{const orders=await Order.find({user:req.user._id}).sort({createdAt:-1});res.json({orders});});
router.get('/',adminOnly,async(req,res)=>{const orders=await Order.find().populate('user','name email').sort({createdAt:-1});res.json({orders});});
router.patch('/:id/status',adminOnly,async(req,res)=>{
 const allowed=['Processing','Shipped','Delivered','Cancelled'];if(!allowed.includes(req.body.orderStatus))return res.status(400).json({message:'Invalid status'});
 const order=await Order.findByIdAndUpdate(req.params.id,{orderStatus:req.body.orderStatus},{new:true});if(!order)return res.status(404).json({message:'Order not found'});res.json({order});
});
export default router;
