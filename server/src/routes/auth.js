import {Router} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import {protect} from '../middleware/auth.js';
const router=Router();
const tokenFor=(user)=>jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
const safe=(u)=>({id:u._id,name:u.name,email:u.email,role:u.role,phone:u.phone,addresses:u.addresses});
router.post('/register',async(req,res)=>{
 try{
  const {name,password}=req.body;
  const normalizedEmail=String(req.body.email || '').trim().toLowerCase();
  if(!name||!normalizedEmail||!password||password.length<8) return res.status(400).json({message:'Name, email and password (8+ characters) are required'});
  if(await User.findOne({email:normalizedEmail})) return res.status(409).json({message:'Email is already registered'});
  const user=await User.create({name,email:normalizedEmail,password:await bcrypt.hash(password,12)});
  res.status(201).json({token:tokenFor(user),user:safe(user)});
 }catch(e){res.status(500).json({message:e.message});}
});
router.post('/login',async(req,res)=>{
 try{
  const email=String(req.body.email || '').trim().toLowerCase();
  const user=await User.findOne({email}).select('+password');
  if(!user||!await bcrypt.compare(req.body.password||'',user.password)) return res.status(401).json({message:'Invalid email or password'});
  res.json({token:tokenFor(user),user:safe(user)});
 }catch(e){res.status(500).json({message:e.message});}
});
router.get('/me',protect,(req,res)=>res.json({user:safe(req.user)}));
router.put('/me',protect,async(req,res)=>{
 req.user.name=req.body.name||req.user.name; req.user.phone=req.body.phone??req.user.phone;
 await req.user.save(); res.json({user:safe(req.user)});
});
export default router;
