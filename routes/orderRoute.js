import express from 'express';
import { createManyOrders, createOrder, deleteOrder, getAllOrders, getOrderById, searchOrders, updateOrder } from '../controllers/orderController.js';

const router = express.Router();

router.post('/order', createOrder);
router.get('/orders', getAllOrders);
router.get('/order/search', searchOrders);
router.delete('/order/:id', deleteOrder);
router.put('/order/:id', updateOrder);
router.get('/order/:id', getOrderById);
router.post('/order/bulk', createManyOrders)


export default router;