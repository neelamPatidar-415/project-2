import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncupdateuser } from "../../store/actions/userAction";

function Cart() {
  const products = useSelector((state) => state.productReducer.products);
  const users = useSelector((state) => state.userReducer.users);

  const cartdetails = users.cart?.map((item, index) => {
    const productDetail = products.find(
      (prod) => prod.id == users.cart[index].productId
    );
    console.log(productDetail);
    const dispatch = useDispatch();

    const decreasequantityhandler = (index) => {
      const copyuser = { ...users, cart: [...users.cart] };

      if (copyuser.cart[index].quantity > 1) {
        copyuser.cart[index] = {
          productId: copyuser.cart[index].productId,
          quantity: copyuser.cart[index].quantity - 1,
        };
      } else {
        copyuser.cart.splice(index, 1);
      }

      dispatch(asyncupdateuser(copyuser, copyuser.id));
    };

    const increasequantityhandler = (index) => {
      const copyuser = { ...users, cart: [...users.cart] };

      copyuser.cart[index] = {
        productId: copyuser.cart[index].productId,
        quantity: copyuser.cart[index].quantity + 1,
      };
      dispatch(asyncupdateuser(copyuser, copyuser.id));
    };

    return (
      <li
        key={productDetail.id}
        className="p-2 flex w-full bg-gray-500 justify-between items-center"
      >
        <img
          className="h-[90px] w-[90px]"
          src={productDetail.image}
          alt="item image"
        />
        <span className="text-xl">{productDetail.title}</span>
        <span className="">
          <button
            onClick={() => decreasequantityhandler(index)}
            className="text-3xl mx-2 text-white cursor-pointer"
          >
            -
          </button>
          <span className="bg-gray-300 rounded p-2">{item.quantity}</span>
          <button
            onClick={() => increasequantityhandler(index)}
            className="text-3xl mx-2 cursor-pointer text-white"
          >
            +
          </button>
        </span>
      </li>
    );
  });
  return (
    <ul className="m-5 p-2 items-center flex flex-col gap-3 justify-center">
      {cartdetails}
    </ul>
  );
}

export default Cart;
