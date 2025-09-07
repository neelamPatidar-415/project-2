import React from 'react';
import { Route, Routes } from 'react-router';
import Home from '../pages/Home';
import Products from '../pages/Products';
import Login from '../pages/Login';
import PageNotFound from '../pages/PageNotFound';
import Register from '../pages/Register';
import Create from '../pages/Admin/Create';
import ProductDetails from '../pages/Admin/Update';
import { useSelector } from 'react-redux';
import AuthWrapper from './AuthWrapper';
import Profile from '../pages/Users/Profile';
import Cart from '../pages/Users/Cart';

function MainRouter() {
  const {users} = useSelector((state)=> state.userReducer);

  return (
    <Routes>
        <Route path="/" element={users ?<Products />:<Home />} />
        {/* <Route path="/Products" element={<Products />} /> */}
        
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />

        <Route path="/admin/create-product" element={<AuthWrapper><Create /></AuthWrapper>} />
        <Route path="/product/:id" element={<AuthWrapper><ProductDetails /></AuthWrapper>} />
        <Route path="/profile" element={<AuthWrapper><Profile /></AuthWrapper>} />
        <Route path="/cart" element={<AuthWrapper><Cart /></AuthWrapper>} />

        <Route path="*" element={<PageNotFound />} />

    </Routes>
  );
}

export default MainRouter;