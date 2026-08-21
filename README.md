# Mini E-Commerce v2

## Features
- User register/login with JWT authentication
- Admin login and role-based access
- 50 seeded products
- 20 seeded demo orders
- Product search and details
- Cart and authenticated checkout
- User order history
- Admin order management/status updates
- Admin product delete
- MongoDB database

## Run backend
```bash
cd backend
npm install
npm run seed
npm start
```

## Run frontend (new terminal)
```bash
cd frontend
npm install
npm start
```

Frontend: http://localhost:3000
Backend: http://localhost:8000

## Demo accounts
Admin: admin@example.com / admin123
User: user@example.com / user123

Make sure MongoDB is running locally before `npm run seed`.
