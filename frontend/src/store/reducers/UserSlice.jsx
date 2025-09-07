import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    users : null,
}
const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loadusers: (state, action) =>{
            console.log("Reducer hit:", action.payload);
            // state.user = null;
            state.users = action.payload; 
        },
        removeusers: (state, action) =>{
            state.users = null;
        }
    }
})

export default userSlice.reducer;
export const { loadusers, removeusers } = userSlice.actions;