import {Router} from 'express';
import Wishlist from '../models/Wishlist.js';
import {protect} from '../middleware/auth.js';
const router=Router();router.use(protect);
router.get('/',async(req,res)=>{const w=await Wishlist.findOne({user:req.user._id}).populate('products');res.json({products:w?.products||[]});});
router.post('/:productId',async(req,res)=>{
 let w=await Wishlist.findOne({user:req.user._id});if(!w)w=await Wishlist.create({user:req.user._id,products:[]});
 const id=req.params.productId;w.products=w.products.some(x=>x.toString()===id)?w.products.filter(x=>x.toString()!==id):[...w.products,id];
 await w.save();await w.populate('products');res.json({products:w.products});
});
export default router;
