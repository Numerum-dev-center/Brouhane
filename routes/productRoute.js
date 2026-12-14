import express from 'express';
import { createManyProducts, createProduct, deleteProduct, getAllProducts, getProductById, searchProducts, updateProduct } from '../controllers/productController.js';


const router = express.Router();

router.post('/product', createProduct);
router.get('/products', getAllProducts);
router.get("/product/search", searchProducts);
router.get('/product/:id', getProductById);
router.put('/product/:id', updateProduct);
router.delete('/product/:id', deleteProduct);
router.post('/products/bulk', createManyProducts);



export default router;