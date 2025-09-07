import React, { useEffect, useState } from "react";
import MainRouter from "./routes/MainRouter";
import Nav from "./components/Nav";
import { useDispatch, useSelector } from "react-redux";
import { asynccurrentuser } from "./store/actions/userAction"; 
import { asyncloadproducts } from "./store/actions/productAction";

function App() {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.userReducer);
  const { products } = useSelector((state) => state.productReducer);

  useEffect(() => {
    !users && dispatch(asynccurrentuser());
  }, [users]);

  useEffect(() => {
    products.length == 0 && dispatch(asyncloadproducts());
  }, [products]);

  return (
    <div className=" overflow-auto font-sans bg-rose-300 h-screen w-screen">
      <Nav />
      <MainRouter />
    </div>
  );
}

export default App;
