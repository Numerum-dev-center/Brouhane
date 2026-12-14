import express from 'express';
import productRoutes from './routes/productRoute.js';
import orderRoutes from './routes/orderRoute.js';


const app = express();
app.use(express.json());

app.use('/', productRoutes)
app.use('/api', orderRoutes)


export default app;