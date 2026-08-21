const r=require('express').Router();const c=require('../controllers/orderController');const {protect,admin}=require('../middleware/auth');
r.post('/order',protect,c.createOrder);r.get('/orders/me',protect,c.myOrders);r.get('/admin/orders',protect,admin,c.getAllOrders);r.put('/admin/order/:id',protect,admin,c.updateOrder);module.exports=r;
