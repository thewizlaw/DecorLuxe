import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import connectDB from './config/db.js';

import loginRoutes from './routes/loginRoutes.js';
import signupRoutes from './routes/SignupRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import productReviewRoutes from './routes/ProductReview.js';
import wishlistRoutes from './routes/WishlistRoutes.js';
import sellerRoutes from './routes/SellerRoutes.js';
import userDetailsRoutes from './routes/UserDetailsRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import adminSellerRoutes from './routes/Admin/sellerRoutes.js';
import adminUserRoutes from './routes/Admin/userRoutes.js';
import checkoutRoutes from './routes/payment/checkoutRoutes.js';
import orderRoutes from './routes/payment/orderRoutes.js';
import searchRoutes from './routes/search/searchRoutes.js';
import allOrderRoutes from './routes/profile/allOrderRoutes.js';
import orderViewRoutes from './routes/seller/orderViewRoutes.js';
import sellerProfileRoutes from './routes/seller/sellerProfileRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import adminAnalyticsRoutes from './routes/Admin/adminRoutes.js';
import sentimentRoutes from './routes/Admin/sentimentRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

const app = express();
const port = Number(process.env.PORT) || 5000;
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    // Permit non-browser clients (for example health checks and local scripts).
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin is not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(path.join(currentDirectory, 'uploads')));

app.use('/api/login', loginRoutes);
app.use('/api/user/signup', signupRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/products', productReviewRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/seller/signup', sellerRoutes);
app.use('/api/userDetails', userDetailsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/admin/sellers', adminSellerRoutes);
app.use('/api/admin', adminUserRoutes);
app.use('/api/checkout', checkoutRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/order/user-orders', allOrderRoutes);
app.use('/api/seller-orders', orderViewRoutes);
app.use('/api/sellersProfile', sellerProfileRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/sentiment', sentimentRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin/analytics', adminAnalyticsRoutes);

app.use((error, req, res, next) => {
  console.error('Unhandled request error:', error.message);

  if (res.headersSent) {
    return next(error);
  }

  const statusCode = error.message === 'Origin is not allowed by CORS' ? 403 : 500;
  return res.status(statusCode).json({
    message: statusCode === 403 ? 'Request origin is not allowed.' : 'Internal server error.',
  });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`DecorLuxe API listening on port ${port}`);
    });
  } catch (error) {
    console.error('Unable to start the API:', error.message);
    process.exitCode = 1;
  }
};

if (process.env.NODE_ENV !== 'test') {
  startServer();
}

export default app;
