import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import {
  asynccreateproducts,
  asyncdeleteproducts,
  asyncupdateproducts,
} from "../../store/actions/productAction";

function ProductDetails() {
  const { id } = useParams();
  // const {productReducer : {products} , userReducer : {users} }= useSelector((state) => state);
  const products = useSelector((state) => state.productReducer.products);
  const users = useSelector((state) => state.userReducer.users);

  const product = products?.find((product) => product.id == id);

  const { register, reset, handleSubmit } = useForm({ defaultValues: product });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const updateProductHandler = (data) => {
    dispatch(asyncupdateproducts(data, id));
    toast.success("Product updated!!");
    navigate("/");
  };

  const deleteProductHandler = () => {
    dispatch(asyncdeleteproducts(id));
    toast.success("Product deleted!!");
    navigate("/");
  };

  return product ? (
    <>
      <div className="w-screen p-2 relative mr-3 flex gap-3 justify-center items-top">
        <img className="w-1/2 h-[300px]" src={product.image} alt="here is product pic" />
        <div>
          <h1 className="text-4xl font-bold mb-2 font-sans">{product.title}</h1>
          <small>{product.description}</small>
          <div>
            <p className="font-thin text-green-900 text-3xl">
              {product.price}/-
            </p>
            <button className="cursor-pointer bg-green-700 p-2 rounded text-white mt-4 ">
              Add to cart
            </button>
          </div>
        </div>
      </div>
      {users && users?.isAdmin && (
        <>
          <form
            onSubmit={handleSubmit(updateProductHandler)}
            className="flex flex-col m-7 gap-y-3 font-sans"
          >
            <input
              {...register("image")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              type="url"
              placeholder="image url"
            />
            <input
              {...register("title")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              type="text"
              placeholder="Title"
            />
            <input
              {...register("price")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              type="number"
              placeholder="0.00"
            />
            <textarea
              {...register("description")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              placeholder="Enter description here"
            ></textarea>
            <input
              {...register("category")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              type="text"
              placeholder="Category"
            />
            <button className="text-2xl mt-4 w-[60%] border-2 border-black bg-green-600 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded p-1 ">
              Update Product
            </button>
          </form>
          <button
            onClick={handleSubmit(deleteProductHandler)}
            className="text-2xl ml-8 w-[50%] border-2 border-black bg-red-600 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded p-1 "
          >
            Delete Product
          </button>
        </>
      )}
    </>
  ) : (
    "Loading...."
  );
}

export default ProductDetails;
