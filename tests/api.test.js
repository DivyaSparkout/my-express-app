const request = require('supertest');
const app = require('../src/app');

describe('API Endpoints', () => {
  let adminToken;
  let userToken;
  let productId;

  // Admin Tests
  describe('Admin Authentication', () => {
    test('POST /api/admin/auth/register - should register a new admin', async () => {
      const response = await request(app)
        .post('/api/admin/auth/register')
        .send({
          name: 'Test Admin',
          email: `testadmin${Date.now()}@example.com`,
          password: 'Admin123'
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data.user.role).toBe('admin');
    });

    test('POST /api/admin/auth/login - should login admin', async () => {
      // First register
      const registerRes = await request(app)
        .post('/api/admin/auth/register')
        .send({
          name: 'Login Test Admin',
          email: `loginadmin${Date.now()}@example.com`,
          password: 'Admin123'
        });

      const email = registerRes.body.data.user.email;

      // Then login
      const response = await request(app)
        .post('/api/admin/auth/login')
        .send({
          email: email,
          password: 'Admin123'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      adminToken = response.body.data.token;
    });

    test('POST /api/admin/auth/login - should fail with invalid credentials', async () => {
      const response = await request(app)
        .post('/api/admin/auth/login')
        .send({
          email: 'wrongadmin@example.com',
          password: 'wrongpassword'
        });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  // User Tests
  describe('User Authentication', () => {
    test('POST /api/user/auth/register - should register a new user', async () => {
      const response = await request(app)
        .post('/api/user/auth/register')
        .send({
          name: 'Test User',
          email: `testuser${Date.now()}@example.com`,
          password: 'User123'
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data.user.role).toBe('user');
    });

    test('POST /api/user/auth/login - should login user', async () => {
      // First register
      const registerRes = await request(app)
        .post('/api/user/auth/register')
        .send({
          name: 'Login Test User',
          email: `loginuser${Date.now()}@example.com`,
          password: 'User123'
        });

      const email = registerRes.body.data.user.email;

      // Then login
      const response = await request(app)
        .post('/api/user/auth/login')
        .send({
          email: email,
          password: 'User123'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      userToken = response.body.data.token;
    });

    test('GET /api/user/profile - should get user profile', async () => {
      const response = await request(app)
        .get('/api/user/profile')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user).toHaveProperty('email');
    });

    test('GET /api/user/profile - should fail without token', async () => {
      const response = await request(app)
        .get('/api/user/profile');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  // Product Tests (Admin only)
  describe('Product CRUD Operations', () => {
    test('POST /api/products - admin should create product', async () => {
      const response = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Test Laptop',
          description: 'High performance laptop for testing',
          price: 999.99,
          category: 'Electronics',
          stock: 10
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.product).toHaveProperty('name', 'Test Laptop');
      productId = response.body.data.product._id;
    });

    test('POST /api/products - user should not be able to create product', async () => {
      const response = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Test Product',
          description: 'Test description',
          price: 99.99,
          category: 'Test'
        });

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });

    test('GET /api/products - admin should get all products', async () => {
      const response = await request(app)
        .get('/api/products')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('products');
      expect(Array.isArray(response.body.data.products)).toBe(true);
    });

    test('GET /api/products/:id - admin should get single product', async () => {
      const response = await request(app)
        .get(`/api/products/${productId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.product).toHaveProperty('_id', productId);
    });

    test('PUT /api/products/:id - admin should update product', async () => {
      const response = await request(app)
        .put(`/api/products/${productId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          price: 899.99,
          stock: 5
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.product.price).toBe(899.99);
    });

    test('DELETE /api/products/:id - admin should delete product', async () => {
      const response = await request(app)
        .delete(`/api/products/${productId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });

  // Validation Tests
  describe('Input Validation', () => {
    test('POST /api/user/auth/register - should fail with invalid email', async () => {
      const response = await request(app)
        .post('/api/user/auth/register')
        .send({
          name: 'Test User',
          email: 'invalidemail',
          password: 'User123'
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.errors).toBeDefined();
    });

    test('POST /api/products - should fail with missing required fields', async () => {
      const response = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Test Product'
          // Missing description, price, category
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });
});
