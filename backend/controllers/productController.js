const Product=require('../models/productModel');
exports.getProducts=async(req,res)=>{const q=req.query.keyword?{name:{$regex:req.query.keyword,$options:'i'}}:{};const products=await Product.find(q).sort({createdAt:-1});res.json({success:true,count:products.length,products});};
exports.getSingleProduct=async(req,res)=>{const product=await Product.findById(req.params.id);if(!product)return res.status(404).json({success:false,message:'Product not found'});res.json({success:true,product});};
exports.createProduct=async(req,res)=>{const p=await Product.create(req.body);res.status(201).json({success:true,product:p});};
exports.updateProduct=async(req,res)=>{const p=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!p)return res.status(404).json({success:false,message:'Product not found'});res.json({success:true,product:p});};
exports.deleteProduct=async(req,res)=>{const p=await Product.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({success:false,message:'Product not found'});res.json({success:true,message:'Product deleted'});};
