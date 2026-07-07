# SRM E-Commerce Backend

A Node.js/Express e-commerce backend API with authentication, product management, and email notifications.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Database:** MongoDB with Mongoose 9
- **Auth:** bcrypt + JSON Web Tokens
- **Email:** Nodemailer (Gmail SMTP)
- **Security:** Helmet, CORS, express-rate-limit
- **Other:** Compression, Morgan (logging), dotenv

## API Endpoints

### Auth (`/auth`)

| Method | Endpoint     | Description          |
|--------|-------------|----------------------|
| POST   | `/register` | Register new user    |
| POST   | `/login`    | Login user           |

### Products (`/products`)

| Method | Endpoint           | Description              |
|--------|-------------------|--------------------------|
| GET    | `/`               | Fetch all products       |
| GET    | `/:id`            | Fetch single product     |
| POST   | `/`               | Create a product         |
| POST   | `/bulkproducts`   | Bulk insert products     |
| PUT    | `/:id`            | Update a product         |
| DELETE | `/:id`            | Delete a product         |

## Setup

1. Clone the repo and install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```
PORT=3000
GMAILUSER='your-email@gmail.com'
GMAILPASS='your-app-password'
MONGODBURL='mongodb://localhost:27017/srmdb'
JWTSECRET='your-secret-key'
```

3. Start the server:
```bash
node app.js
```

## Environment Variables

| Variable     | Description                  |
|-------------|------------------------------|
| `PORT`      | Server port (default: 3000)  |
| `GMAILUSER` | Gmail address for Nodemailer |
| `GMAILPASS` | Gmail app password           |
| `MONGODBURL`| MongoDB connection string    |
| `JWTSECRET` | Secret key for JWT signing   |

## Features

- User registration with welcome email
- JWT-based authentication
- Rate limiting (100 requests per 15 min per IP)
- Security headers via Helmet
- Response compression
- Product CRUD with bulk insert support
