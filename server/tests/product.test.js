const request = require('supertest');
const app = require('../index');
const Product = require('../models/productModel');

// Mock the Product model
jest.mock('../models/productModel');

describe('Product API', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('GET /api/products', () => {
        it('should return all products', async () => {
            const mockProducts = [
                { _id: '1', name: 'Product 1', price: 100 },
                { _id: '2', name: 'Product 2', price: 200 }
            ];

            Product.find.mockResolvedValue(mockProducts);

            const res = await request(app).get('/api/products');

            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveLength(2);
            expect(res.body[0].name).toEqual('Product 1');
        });
    });

    describe('GET /api/products/:id', () => {
        it('should return a single product if it exists', async () => {
            const mockProduct = { _id: '1', name: 'Product 1', price: 100 };
            Product.findById.mockResolvedValue(mockProduct);

            const res = await request(app).get('/api/products/1');

            expect(res.statusCode).toEqual(200);
            expect(res.body.name).toEqual('Product 1');
        });

        it('should return 404 if product not found', async () => {
            Product.findById.mockResolvedValue(null);

            const res = await request(app).get('/api/products/999');

            expect(res.statusCode).toEqual(404);
            expect(res.body.message).toEqual('Product not found');
        });
    });
});
