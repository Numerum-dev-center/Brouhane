import request from 'supertest';
import app from '../app.js';
import {test, before, after} from 'node:test';
import assert from 'node:assert';
import { connecterDB } from '../config/database.js';
import mongoose from 'mongoose';

before(async () => {
    await connecterDB();
});
after(async () => {
    await mongoose.connection.close();
})
test('GET /products should return status 200', async () => {
    const response = await request(app).get('/products');
    

    assert.strictEqual(response.status, 200);
});
test('GET /product/:id should return status 200', async () => {
    const response = await request(app).get('/product/6b1b45e3933e08316ba10947');

    assert.strictEqual(response.status, 200);
})
