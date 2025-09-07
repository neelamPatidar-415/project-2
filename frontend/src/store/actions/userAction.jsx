import { toast } from "react-toastify";
import axios from "../../api/apiconfig";
import { loadusers, removeusers } from "../reducers/UserSlice";
import { useNavigate, useNavigation } from "react-router";

export const asynccurrentuser = () => async (dispatch, getState) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    //now if user logged in he to use save karo store me
    if (user) dispatch(loadusers(user));
    else {
      console.log("User not logged in");
    }
  } catch (error) {
    console.log(error);
  }
};

export const asynclogoutuser = () => async (dispatch, getState) => {
  try {
    localStorage.removeItem("user");
    dispatch(removeusers());
    //particular wahi user ke laptop pe usi ka bs hoga localstorage so use login and logout wahi se karenge
  } catch (error) {
    console.log(error);
  }
};

export const asyncloginuser = (user) => async (dispatch, getState) => {
  try {
    const { data } = await axios.get(
      `/users?email=${user.email}&password=${user.password}`
    ); /// yaha console karke dekha to -> res.data ke andar ans tha so { data } is extract data from res
    // console.log(data[0]);
    if (data[0] != undefined) {
      localStorage.setItem("user", JSON.stringify(data[0]));
      dispatch(loadusers(data[0]));
      toast.success("logged in successful!");
    } else {
      toast.error("Email or Password is wrong");
    }
  } catch (error) {
    console.log(error);
  }
};

export const asyncregisteruser = (user) => async (dispatch, getState) => {
  try {
    const res = await axios.post("/users", user);
    // console.log(res);
  } catch (error) {
    console.log(error);
    toast.error("Something went wrong from userAction");
  }
};

export const asyncdeleteuser = (id) => async (dispatch, getState) => {
  try {
    await axios.delete("/users/" + id);
    dispatch(asynclogoutuser());
  } catch (error) {
    console.log(error);
  }
};

export const asyncupdateuser = (user, id) => async (dispatch, getState) => {
  try {
    const { data } = await axios.patch("/users/" + id, user);
    console.log(data);
    localStorage.setItem("user", JSON.stringify(data));
    // dispatch(removeusers());
    // dispatch(loadusers({...data}));
    dispatch(asynccurrentuser())

  } catch (error) {
    console.log(error);
    toast.error("Something went wrong from userAction");
  }
};
