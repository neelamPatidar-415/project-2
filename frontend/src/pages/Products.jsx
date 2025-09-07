import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { asyncupdateuser } from "../store/actions/userAction";

function Products() {
  const products = useSelector((state) => state.productReducer.products);
  const users = useSelector((state) => state.userReducer.users);
  // const {productReducer : {products}, userReducer : {users}} = useSelector((state) => state);
  const dispatch = useDispatch();
  console.log(products);

  const addtocart = (id)=> {
    console.log("just hit add to cart handler");
    console.log(users);
    const copyuser = {...users, cart:[...users?.cart]}; 
    // look here deep and shallow copy ka concept lagega cuz copyuser is an arr so , ok cart is arr inside arr 
    const x = copyuser.cart.findIndex((c)=> c.productId == id);
    if(x == -1){
      copyuser.cart.push({ productId: id, quantity : 1});
    }else{
      copyuser.cart[x] = { productId : id , quantity : (copyuser.cart[x].quantity + 1)};
    }
    // console.log(copyuser);
    dispatch(asyncupdateuser(copyuser, copyuser.id));
  }

  const readproducts = products.map((product) => {
    return (
      <div className="rounded w-[24%] m-5 p-1 bg-white h-[350px] font-sans" key={product.id}>
        <img className="rounded w-[95%] h-[45%] mx-auto" src={product.image? product.image : "https://imgs.search.brave.com/sgltwrdy3uM4t550u6_kN5JUUQj9q96LM32ittgyOgo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM3/NzYyMDk3OS9waG90/by9hLXBvcnRyYWl0/LW9mLWFzaWFuLWZl/bWFsZS10ZWVuYWdl/ci5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9ODRDODFrVHNi/QXRodXhsTU56UHdr/TkZ3eFJJNlg0THAy/WUFIb1k4WW1yZz0"} alt="product img" />
        <h1 className="font-semibold">{product.title}</h1>
        <h1 className="font-light text-sm">{product.description.slice(0, 100)}..</h1>
        <div>
          <p className="font-bold">{product.price}/-</p>
          <button onClick={()=>{addtocart(product.id)}} className="cursor-pointer bg-green-700 px-1 rounded text-white ">Add to cart</button>
        </div>
        <Link className="text-red-700 text-sm" to={`/product/${product.id}`}>More Info...</Link>
      </div>
    );
  });
  return products.length > 0 ? (
    <div className="flex flex-wrap h-screen w-screen overflow-auto">{readproducts}</div>
  ) : (
    "Loading...."
  );
}

export default Products;
