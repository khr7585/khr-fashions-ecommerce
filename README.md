# KHR Fashions

A full-stack fashion e-commerce app built with vanilla JavaScript, Node.js, Express, MongoDB and Razorpay.

![Home page](screenshots/home.png)

**Live demo:** https://khr-fashions-frontend.onrender.com

## Features

- **Catalogue:** product grid, product detail pages, sale and out-of-stock badges
- **Search:** live search by name with category chips
- **Cart:** saved to the user’s account, with stock limits on quantity
- **Wishlist:** save favourites in the browser
- **Accounts:** sign up, log in, log out and request a password reset, using JWT in an HTTP-only cookie
- **Checkout:** address, summary and payment steps with Razorpay signature verification
- **Orders:** order history for logged-in users
- **Contact:** form that emails the store owner through Resend

## Tech stack

| Layer    | Technology                    |
| -------- | ----------------------------- |
| Frontend | HTML, CSS, vanilla JavaScript |
| Backend  | Node.js, Express 5            |
| Database | MongoDB with Mongoose         |
| Auth     | JSON Web Tokens, bcryptjs     |
| Payments | Razorpay                      |
| Email    | Resend                        |

## Architecture

```mermaid
flowchart LR
    B[Browser] -->|REST + cookie| A[Express API]
    A --> M[(MongoDB)]
    A --> R[Razorpay]
    A --> E[Resend]
    B --> R
```

## Screenshots

| Product                                  | Cart                          |
| ---------------------------------------- | ----------------------------- |
| ![Product page](screenshots/product.png) | ![Cart](screenshots/cart.png) |

| Login                           | Contact                             |
| ------------------------------- | ----------------------------------- |
| ![Login](screenshots/login.png) | ![Contact](screenshots/contact.png) |

## Getting started

### Prerequisites

- Node.js 20 or later and npm
- A MongoDB database (local or Atlas)
- Razorpay test keys
- A Resend API key

### 1. Clone and install

```bash
git clone https://github.com/khr7585/khr-fashions-ecommerce.git
cd khr-fashions-ecommerce/backend
npm install
```

### 2. Configure `backend/.env`

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/khr-fashions
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
RAZORPAY_KEY_SECRET=your_secret
RESEND_API_KEY=re_xxxxxxxx
EMAIL_FROM=onboarding@resend.dev
EMAIL_USER=you@example.com
CLIENT_URL=http://localhost:5500
```

`EMAIL_USER` receives contact form messages. Set `NODE_ENV=production` when deploying over HTTPS.

Also replace the Razorpay key ID in `index.js` with your own `RAZORPAY_KEY_ID`.

### 3. Seed and start the API

```bash
node seed.js   # warning: deletes all existing products first
npm start
```

### 4. Serve the frontend

In a second terminal, from the project root:

```bash
npx serve -l 5500
```

Open `http://localhost:5500`. Use `localhost`, not `127.0.0.1`, or the app will call the deployed API.

The contact form always posts to the deployed API. To test it locally, change `CONTACT_API_URL` in `index.js`.

## API reference

| Method   | Endpoint                    | Login | Description                       |
| -------- | --------------------------- | ----- | --------------------------------- |
| GET      | `/api/health`               | No    | Health check                      |
| POST     | `/api/auth/signup`          | No    | Create an account                 |
| POST     | `/api/auth/login`           | No    | Log in                            |
| POST     | `/api/auth/logout`          | No    | Log out                           |
| GET      | `/api/auth/me`              | Yes   | Current user                      |
| POST     | `/api/auth/verify-email`    | No    | Verify with a token               |
| POST     | `/api/auth/forgot-password` | No    | Email a reset link                |
| POST     | `/api/auth/reset-password`  | No    | Set a new password                |
| GET      | `/api/products`             | No    | List products                     |
| GET      | `/api/products/:id`         | No    | Get one product                   |
| POST     | `/api/products`             | No\*  | Add a product                     |
| PUT      | `/api/products/:id`         | No\*  | Update a product                  |
| DELETE   | `/api/products/:id`         | No\*  | Delete a product                  |
| GET, PUT | `/api/cart`                 | Yes   | Read or replace the cart          |
| GET      | `/api/orders`               | Yes   | Order history                     |
| POST     | `/api/create-order`         | Yes   | Create a Razorpay order           |
| POST     | `/api/verify-payment`       | Yes   | Verify payment and save the order |
| POST     | `/api/contact`              | No    | Send a contact message            |

\* Not yet protected. See below.

## Project structure

```text
├── index.html, index.js, index.css   # Home, search, checkout, orders
├── about-page/
├── cart-page/
├── login-page/
├── product-page/
├── register-page/
├── images/
├── screenshots/
└── backend/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── seed.js
    └── server.js
```

## Known limitations and roadmap

This is a learning project and is not ready for real payments.

- [ ] Restrict product create, update and delete to admins
- [ ] Calculate order totals on the server from database prices
- [ ] Escape user input in contact emails and page templates
- [ ] Add the email verification and password reset pages
- [ ] Connect “Add to Cart” on the product page
- [ ] Show ₹ consistently in the cart
- [ ] Add automated tests

## Author

**Hemanth Reddy** ([@khr7585](https://github.com/khr7585))
