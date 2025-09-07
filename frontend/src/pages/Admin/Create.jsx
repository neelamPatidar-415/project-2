import React from 'react';
import {useForm} from 'react-hook-form';
import {nanoid} from 'nanoid';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux'
import { asynccreateproducts } from '../../store/actions/productAction';

function Create() {
  const {register, reset, handleSubmit} = useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const CreateProductHandler = (product)=>{
      // console.log("hit to create product");
        product.id = nanoid();
        product.cart = [],
        console.log(product);
        navigate("/")

        dispatch(asynccreateproducts(product));
        toast.success("Product Created!!");
    }
  return (
    <form onSubmit={handleSubmit(CreateProductHandler)} className='flex flex-col m-7 gap-y-3 font-sans'>
        <input {...register("image")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="url" placeholder='image url'/>
        <input {...register("title")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="text" placeholder='Title'/>
        <input {...register("price")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="number" placeholder='0.00'/>
        <textarea {...register("description")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" placeholder='Enter description here'></textarea>
        <input {...register("category")} className="outline-0 text-2xl border-b-2 p-2 w-[40%]" type="text" placeholder='Category'/>
        <button className='text-2xl mt-4 w-[40%] border-2 border-black bg-green-600 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded '>Create Product</button>
    </form>
  );
}

export default Create;