const request = require('supertest');
const app = require('../index');
const User = require('../models/userModel');

jest.mock('../models/userModel');

describe('User API', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('POST /api/users', () => {
        it('should register a new user', async () => {
            const userData = { name: 'Test User', email: 'test@example.com', password: 'password123' };

            User.findOne.mockResolvedValue(null);
            User.create.mockResolvedValue({
                _id: '123',
                ...userData,
                isAdmin: false
            });

            const res = await request(app)
                .post('/api/users')
                .send(userData);

            expect(res.statusCode).toEqual(201);
            expect(res.body).toHaveProperty('token');
            expect(res.body.name).toEqual(userData.name);
        });

        it('should return 400 if user already exists', async () => {
            User.findOne.mockResolvedValue({ email: 'test@example.com' });

            const res = await request(app)
                .post('/api/users')
                .send({ name: 'Test User', email: 'test@example.com', password: 'password123' });

            expect(res.statusCode).toEqual(400);
            expect(res.body.message).toEqual('User already exists');
        });
    });
});
