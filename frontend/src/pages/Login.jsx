import React from 'react';
import {useForm} from 'react-hook-form';
import { Link, useNavigate } from 'react-router';
import {nanoid} from 'nanoid';
import { toast } from 'react-toastify';
import { asyncloginuser } from '../store/actions/userAction';
import { useDispatch } from 'react-redux'

function Login() {
    const {register, reset, handleSubmit} = useForm();
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const LoginHandler = (user)=>{
        console.log(user);
        dispatch(asyncloginuser(user));
        navigate("/");
    }
  return (
    <form onSubmit={handleSubmit(LoginHandler)} className='flex flex-col m-7 gap-y-3 font-sans'>
        <input {...register("email")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="text" placeholder='Email'/>
        <input {...register("password")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="text" placeholder='Password'/>
        <button className='text-2xl mt-4 w-[40%] border-2 border-black bg-green-600 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded '>Login</button>
        <p>
            Don't have an account? <Link className='text-red-700' to="/Register">Register</Link>
        </p>
    </form>
  );
}

export default Login;