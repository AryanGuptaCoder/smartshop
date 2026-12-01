import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  items:[{product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},name:String,image:String,price:Number,quantity:Number}],
  shippingAddress:{fullName:String,phone:String,line1:String,line2:String,city:String,state:String,pincode:String,country:String},
  paymentMethod:{type:String,enum:['COD','TEST_CARD'],default:'COD'},
  paymentStatus:{type:String,enum:['pending','paid','failed'],default:'pending'},
  orderStatus:{type:String,enum:['Placed','Processing','Shipped','Delivered','Cancelled'],default:'Placed'},
  subtotal:Number,shipping:Number,tax:Number,total:Number
},{timestamps:true});
export default mongoose.model('Order',orderSchema);
