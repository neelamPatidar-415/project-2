import { toast } from "react-toastify";
import axios from "../../api/apiconfig";
import { loadproducts } from "../reducers/ProductSlice";

export const asyncloadproducts = (product) => async(dispatch, getState) => {
    try{
        const {data} = await axios.get("/products");
        dispatch(loadproducts(data));
    }catch(error){
        console.log(error);
    }
}

export const asynccreateproducts =  (product) => async (dispatch, getState) =>{
    try{
        const res = await axios.post("/products", product);
        dispatch(asyncloadproducts());
    }catch(error){
        console.log(error);
    }
}

export const asyncdeleteproducts =  (id) => async (dispatch, getState) =>{
    try{
        await axios.delete("/products/" + id);
        dispatch(asyncloadproducts());
    }catch(error){
        console.log(error);
    }
}

export const asyncupdateproducts =  (product, id) => async (dispatch, getState) =>{
    try{
        await axios.patch("/products/" + id, product);
        dispatch(asyncloadproducts());
    }catch(error){
        console.log(error);
    }
}