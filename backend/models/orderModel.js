const mongoose=require('mongoose');
const orderSchema=new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
 cartItems:Array, amount:{type:Number,required:true}, status:{type:String,enum:['pending','processing','shipped','delivered','cancelled'],default:'pending'},
 shippingInfo:{name:String,address:String,city:String,postalCode:String,phone:String},createdAt:{type:Date,default:Date.now}
});
module.exports=mongoose.model('Order',orderSchema);
