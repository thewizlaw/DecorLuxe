import User from '../models/UserModel.js';
import Seller from '../models/SellerModel.js';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';

const createAccessToken = (payload) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }

  return jwt.sign(payload, secret, { expiresIn: '1h' });
};

export const login = async (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    // Privileged accounts are enabled only when credentials are explicitly configured.
    if (
      process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD &&
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = createAccessToken({
        id: 'admin',
        email: process.env.ADMIN_EMAIL,
        role: 'admin',
      });

      return res.status(200).json({
        message: 'Admin login successful',
        token,
        role: 'admin',
        redirectTo: '/admin',
      });
    }

    if (
      process.env.DESIGNER_EMAIL &&
      process.env.DESIGNER_PASSWORD &&
      email === process.env.DESIGNER_EMAIL &&
      password === process.env.DESIGNER_PASSWORD
    ) {
      const token = createAccessToken({
        id: 'designer',
        email: process.env.DESIGNER_EMAIL,
        role: 'designer',
      });

      return res.status(200).json({
        message: 'Designer login successful',
        token,
        role: 'designer',
        redirectTo: '/designer',
      });
    }

    const user = await User.findOne({ email });
    const seller = user ? null : await Seller.findOne({ email });

    if (!user && !seller) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const account = user || seller;
    const role = user ? 'user' : 'seller';
    const passwordMatches = await argon2.verify(account.password, password);

    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = createAccessToken({
      id: account._id.toString(),
      email: account.email,
      role,
    });

    return res.status(200).json({
      message: 'Login successful',
      token,
      role,
      account: {
        id: account._id,
        email: account.email,
        firstName: account.firstName,
        lastName: account.lastName,
      },
      redirectTo: role === 'user' ? '/dashboard' : '/seller-dashboard',
    });
  } catch (error) {
    // Never log credentials, account documents, or signed tokens.
    console.error('Login request failed:', error.message);
    return res.status(500).json({ message: 'Unable to process login at this time.' });
  }
};
