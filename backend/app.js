const express=require('express');const app=express();const dotenv=require('dotenv');const path=require('path');const cors=require('cors');const connectDatabase=require('./config/connectDatabase');
dotenv.config({path:path.join(__dirname,'config','config.env')});connectDatabase();
app.use(cors());app.use(express.json());app.use('/api/v1/auth',require('./routes/auth'));app.use('/api/v1',require('./routes/product'));app.use('/api/v1',require('./routes/order'));
app.get('/api/v1/health',(req,res)=>res.json({success:true,message:'API running'}));
if(process.env.NODE_ENV==='production'){app.use(express.static(path.join(__dirname,'..','frontend','build')));app.get('*',(req,res)=>res.sendFile(path.resolve(__dirname,'..','frontend','build','index.html')))}
app.listen(process.env.PORT,()=>console.log(`Server running on http://localhost:${process.env.PORT}`));
