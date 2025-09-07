import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router';
import { asynclogoutuser } from '../store/actions/userAction';
import { toast } from 'react-toastify';

function Nav() {
  const user = useSelector((state)=> state.userReducer.users);
  // console.log(user);
  const dispatch = useDispatch();
  const logouthandler = ()=> {
    dispatch(asynclogoutuser());
    toast.error("Logged out");
  }
  return (
    <div className='mb-5 flex justify-center items-center gap-x-5 text-xl font-semibold'>
        <NavLink className={(e) => e.isActive? "text-red-700" : ""} to="/">Home</NavLink>
        {/* <NavLink className={(e) => e.isActive? "text-red-700" : ""} to="/Products">Products</NavLink> */}
        {user ?(<>
        {user && user?.isAdmin && <NavLink className={(e) => e.isActive? "text-red-700" : ""} to="/admin/create-product">Create-Product</NavLink>}
        <NavLink className={(e) => e.isActive? "text-red-700" : ""} to="/profile">Settings</NavLink>
        <NavLink className={(e) => e.isActive? "text-red-700" : ""} to="/cart">Cart</NavLink>
        {/* <button className='cursor-pointer' onClick={logouthandler}>Logout</button> */}
        </>):
        (<>
        <NavLink className={(e) => e.isActive? "text-red-700" : ""} to="/Login">Login</NavLink>
        </>)}
    </div>
  );
}

export default Nav;

