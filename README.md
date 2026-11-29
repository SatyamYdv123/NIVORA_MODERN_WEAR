# Nivora – Modern Wear

A full-stack fashion e-commerce platform designed to provide a seamless online shopping experience. Built using the MERN stack, Nivora enables customers to explore fashion collections, manage shopping carts, place orders, and make online payments through a responsive and user-friendly interface.

## Features

### Customer Panel

- Secure user registration and login using JWT authentication.
- Browse fashion products and collections.
- Product search, filtering, and sorting.
- Detailed product pages with size selection.
- Shopping cart management.
- Checkout and order placement.
- Online payment integration with Stripe and Razorpay.
- Cash on Delivery support.
- Order history and status tracking.
- Responsive design across desktop, tablet, and mobile devices.

### Admin Panel

- Secure admin authentication.
- Add, view, and remove products.
- Manage product images and inventory listings.
- View and manage customer orders.
- Update order status.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Tailwind CSS | Responsive UI styling |
| Node.js | Backend runtime |
| Express.js | RESTful API development |
| MongoDB | Database management |
| Mongoose | Database modeling |
| JWT | Authentication and authorization |
| Cloudinary | Image storage and management |
| Multer | File uploads |
| Stripe | Online payments |
| Razorpay | Online payments |
| Axios | API communication |
| Vite | Frontend build tool |

## System Architecture

The application follows a client-server architecture consisting of three main components:

- **Frontend:** Customer-facing shopping interface.
- **Backend:** RESTful APIs, authentication, database operations, and payment processing.
- **Admin Panel:** Product and order management interface.

MongoDB provides persistent data storage, while Cloudinary handles product image storage and delivery.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Cloudinary account
- Stripe and Razorpay accounts

### 1. Clone the repository

```bash
git clone <repository-url>
cd Nivora-Modern-Wear
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file and configure the required database, authentication, Cloudinary, and payment gateway credentials.

```bash
npm run server
```

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Admin panel setup

```bash
cd admin
npm install
npm run dev
```

Configure the backend API URL in the frontend and admin environment files before running the application.

## Security

- JWT-based authentication.
- Protected administrative routes.
- Environment-based credential management.
- Server-side authentication and authorization.

## Future Enhancements

- AI-powered product recommendations.
- Wishlist functionality.
- Product ratings and reviews.
- Discount coupons and promotional offers.
- Advanced sales analytics.

## Author

**Satyam Yadav**

B.Tech in Computer Science and Engineering

Full-Stack Developer | MERN Stack | Data Structures and Algorithms

---

If you find this project useful, consider giving the repository a star.
