import React from 'react';
import {useForm} from 'react-hook-form';
import {nanoid} from 'nanoid';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';
import { asyncregisteruser } from '../store/actions/userAction';
import { useDispatch } from 'react-redux'

function Register() {
    const {register, reset, handleSubmit} = useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const RegisterHandler = (user)=>{
        user.id = nanoid();
        user.isAdmin = false;
        user.cart = [];
        console.log(user);
        reset();
        dispatch(asyncregisteruser(user));
        toast.success("Registration done!!");
        navigate("/Login");
    }
  return (
    <form onSubmit={handleSubmit(RegisterHandler)} className='flex flex-col m-7 gap-y-3 font-sans'>
        <input {...register("username")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="text" placeholder='Username'/>
        <input {...register("email")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="text" placeholder='Email'/>
        <input {...register("password")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="text" placeholder='Password'/>
        <button className='text-2xl mt-4 w-[40%] border-2 border-black bg-green-600 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded '>Register</button>
        <p>
            Already have a account? <Link className='text-red-700' to="/Login">Login</Link>
        </p>
    </form>
  );
}

export default Register;