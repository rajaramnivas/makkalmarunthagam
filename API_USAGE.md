## Backend Scripts

- `npm start` - Start the server
- `npm run dev` - Start server with nodemon (auto-reload)

## Frontend Scripts

- `npm start` - Start React development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## API Testing

You can use tools like Postman or Thunder Client to test the API endpoints.

### Example: Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

### Example: Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### Example: Get Products
```
GET http://localhost:5000/api/products
```

### Example: Create Product (Admin)
```
POST http://localhost:5000/api/products
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "Tulsi Powder",
  "description": "Pure organic tulsi powder",
  "price": 150,
  "category": "Herbal Powder",
  "stock": 50
}
```
