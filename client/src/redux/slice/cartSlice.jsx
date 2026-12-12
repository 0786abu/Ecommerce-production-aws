import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    carts: [],
    cartloading:false,
    in_decloading:false,
    error:null
 
}

const cartSlice = createSlice({
    name:"Cart",
    initialState,
    reducers:{
        addToCart:(state,action)=>{
            state.cartloading = false;
            state.error = null;
            const findindex = state.carts.findIndex((item)=>item.productid === action.payload.productid)
            if(findindex>=0){
                state.carts[findindex].quantity +=1
            }else{
                const newentry = {...action.payload, quantity : 1}
                state.carts = [...state.carts, newentry]
            }
        },
        setIncrement: (state, action) => {
            state.cartloading = false;
            state.error = null;
          
            const item = state.carts.find((cartItem) => cartItem._id === action.payload._id);
            if (item) {
              item.quantity += 1; // Increment the quantity by 1
            } else {
              state.error = "Item not found in the cart";
            }
          },
          setDecrement: (state, action) => {
            state.cartloading = false;
            state.error = null;
          
            const item = state.carts.find((cartItem) => cartItem._id === action.payload._id);
            if (item) {
              // Ensure the quantity doesn't go below 1
              if (item.quantity > 1) {
                item.quantity -= 1; // Decrement the quantity by 1
              } else {
                state.error = "Quantity cannot be less than 1";
              }
            } else {
              state.error = "Item not found in the cart";
            }
          },                   
        setCarts:(state,action)=>{
            state.cartloading = false;
            state.error = null;
            state.carts = action.payload;
        },
        removeFromCart:(state,action)=>{
            state.in_decloading = false;
            state.error = null;
            state.carts = state.carts.filter(cart=>cart._id !== action.payload._id);
        },
        setError:(state,action)=>{
            state.error = action.payload
        },
        setLoading:(state,action)=>{
            if(action.payload===undefined){
                state.cartloading = true;
            }else{
                state.cartloading = action.payload;
            }
        },
        setInDecLoading:(state,action)=>{
            if(action.payload === undefined){
                state.in_decloading = true;
            }else{
                state.in_decloading = action.payload;
            }
        }
    }
})

export const {addToCart, setCarts, removeFromCart, setLoading,setError, setDecrement, setIncrement,setInDecLoading} = cartSlice.actions;

export default cartSlice.reducer;