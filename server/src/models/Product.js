import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true},
  slug:{type:String,required:true,unique:true},
  description:{type:String,default:''},
  category:{type:String,required:true,index:true},
  brand:{type:String,default:''},
  price:{type:Number,required:true,min:0},
  compareAtPrice:{type:Number,default:0},
  images:[String],
  stock:{type:Number,default:0,min:0},
  featured:{type:Boolean,default:false},
  active:{type:Boolean,default:true},
  rating:{type:Number,default:0},
  numReviews:{type:Number,default:0}
},{timestamps:true});
productSchema.index({name:'text',description:'text',brand:'text'});
export default mongoose.model('Product',productSchema);
