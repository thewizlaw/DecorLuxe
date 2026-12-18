import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Header from './components/Header';
import Wishlist from './components/Wishlist';
import Home from './components/Home';
import Login from './components/Authentication/Login/Login';
import Seller from './components/Seller';
import Signup from './components/Authentication/Signup';
import AdminProductPage from './components/Admin/AdminProductPage';
import CategoriesPage from './components/CategoriesPage';
import ProductDetails from './components/ProductDetails';
import UserSignup from './components/Authentication/SignUp/UserSignup';
import SellerSignup from './components/Authentication/SignUp/SellerSignup';
import Profile from './components/Profile/Profile';
import Cart from './components/Cart';
import StockManagement from './components/StockManagement/StockManage';
import AddProduct from './components/StockManagement/AddProduct';
import ViewProduct from './components/StockManagement/ViewProduct';
import AdminSellersPage from './components/Admin/adminSellerPage';
import AdminUserPage from './components/Admin/AdminUserPage';
import Checkout from './components/payment/checkout';
import OrderDetails from './components/payment/OrderDetails';
import SearchResultsPage from './components/search/searchResults';
import OrderHistory from './components/Profile/OrderHistory';
import ProfileView from './components/StockManagement/sellerProfile';
import LightingPage from './components/category/LightingPage';
import DecorationPage from './components/category/DecorationPage';
import BedsPage from './components/category/BedsPage';
import FurniturePage from './components/category/FurniturePage';
import AdminHome from './components/Admin/AdminHome';
import DesignerDashboard from './components/designer/DesignerDashboard';
import Sofa from './components/designer/sofa';
import SofaConfigurator from './components/designer/SofaConfigurator';
import CouchConfigurator from './components/designer/couch';
import SentimentAnalysis from './components/Admin/SentimentAnalysis';

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<><Header /><Home /></>} />
      <Route path="/products" element={<><Header /><CategoriesPage /></>} />
      <Route path="/wishlist" element={<><Header /><Wishlist /></>} />
      <Route path="/login" element={<Login />} />
      <Route path="/seller" element={<><Header /><Seller /></>} />
      <Route path="/stocks" element={<StockManagement />} />
      <Route path="/admin/products" element={<AdminProductPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/products/:id" element={<><Header /><ProductDetails /></>} />
      <Route path="/signupuser" element={<UserSignup />} />
      <Route path="/profile" element={<><Header /><Profile /></>} />
      <Route path="/signupseller" element={<SellerSignup />} />
      <Route path="/cart" element={<><Header /><Cart /></>} />
      <Route path="/add-product" element={<AddProduct />} />
      <Route path="/view-products" element={<ViewProduct />} />
      <Route path="/admin/sellers" element={<AdminSellersPage />} />
      <Route path="/admin/users" element={<AdminUserPage />} />
      <Route path="/checkout" element={<><Header /><Checkout /></>} />
      <Route path="/order-details/:orderId" element={<><Header /><OrderDetails /></>} />
      <Route path="/search" element={<><Header /><SearchResultsPage /></>} />
      <Route path="/order-history" element={<><Header /><OrderHistory /></>} />
      <Route path="/ProfileView" element={<ProfileView />} />
      <Route path="/lighting" element={<><Header /><LightingPage /></>} />
      <Route path="/decoration" element={<><Header /><DecorationPage /></>} />
      <Route path="/beds" element={<><Header /><BedsPage /></>} />
      <Route path="/furniture" element={<><Header /><FurniturePage /></>} />
      <Route path="/admin" element={<AdminHome />} />
      <Route path="/designer" element={<DesignerDashboard />} />
      <Route path="/sofa-1" element={<Sofa />} />
      <Route path="/sofa-2" element={<SofaConfigurator />} />
      <Route path="/sofa-3" element={<CouchConfigurator />} />
      <Route path="/admin/sentiment" element={<SentimentAnalysis />} />
    </Routes>
  </Router>
);

export default App;
