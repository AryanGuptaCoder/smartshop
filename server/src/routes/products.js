import {Router} from 'express';
import Product from '../models/Product.js';
import {protect,adminOnly} from '../middleware/auth.js';
const router=Router();
router.get('/',async(req,res)=>{
 try{
  const {q,category,sort='newest',featured,page=1,limit=12}=req.query;
  const filter={active:true};
  if(category&&category!=='All') filter.category=category;
  if(featured==='true') filter.featured=true;
  if(q) filter.$text={$search:q};
  const sorting={newest:{createdAt:-1},price_asc:{price:1},price_desc:{price:-1},rating:{rating:-1}}[sort]||{createdAt:-1};
  const p=Math.max(1,Number(page)),l=Math.min(48,Math.max(1,Number(limit)));
  const [products,total,categories]=await Promise.all([Product.find(filter).sort(sorting).skip((p-1)*l).limit(l),Product.countDocuments(filter),Product.distinct('category',{active:true})]);
  res.json({products,total,page:p,pages:Math.ceil(total/l),categories});
 }catch(e){res.status(500).json({message:e.message});}
});
router.get('/:id',async(req,res)=>{
 const p=await Product.findOne({_id:req.params.id,active:true});
 if(!p) return res.status(404).json({message:'Product not found'});
 res.json({product:p});
});
router.post('/',protect,adminOnly,async(req,res)=>{
 try{const p=await Product.create({...req.body,slug:(req.body.name||'item').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+Date.now()});res.status(201).json({product:p});}
 catch(e){res.status(400).json({message:e.message});}
});
router.put('/:id',protect,adminOnly,async(req,res)=>{
 try{const p=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!p)return res.status(404).json({message:'Product not found'});res.json({product:p});}
 catch(e){res.status(400).json({message:e.message});}
});
router.delete('/:id',protect,adminOnly,async(req,res)=>{
 const p=await Product.findByIdAndUpdate(req.params.id,{active:false},{new:true});
 if(!p)return res.status(404).json({message:'Product not found'});
 res.json({message:'Product archived'});
});
export default router;
