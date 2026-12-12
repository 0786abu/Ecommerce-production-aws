import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    orders:[],
    myorders:[],
    order:null,
    orderloading:false,
    createloading:false,
    error:null
}

const orderSlice = createSlice({
    name:"Order",
    initialState,
    reducers:{
        createOrder:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.orders.push(action.payload);
            
        },
        setMyOrders:(state,action)=>{
            state.orderloading = false;
            state.error = null;
            state.myorders = action.payload;

        },
        setOrder:(state,action)=>{
            state.orderloading = false;
            state.error = null;
            state.order = action.payload;

        },
        setUpdate:(state,action)=>{
            state.createloading = false;
            state.error = null;
            const exist = state.orders.find(order=>order._id === action.payload._id);
            if(exist){
                state.orders = state.orders.map(order=>order._id === action.payload._id? action.payload : order);
                state.order = action.payload;
            }
        },
        setDelete:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.myorders = state.myorders.filter(order=>order._id !== action.payload._id); 
        },
        setAdminDelete:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.orders = state.orders.filter(order=>order._id !== action.payload._id); 
        },
        setAllOrders:(state,action)=>{
            state.orderloading = false;
            state.error = null;
            state.orders = action.payload;
        },
        setCreateLoading:(state,action)=>{
            if(action.payload===undefined){
                state.createloading = true;
            }else{
                state.createloading = action.payload;
            }
        },
        setLoading:(state)=>{
            state.orderloading = true;
        },
        setError:(state,action)=>{
            state.error = action.payload;
        }
    }
})

export const { createOrder, setCreateLoading,setAdminDelete, setLoading,setDelete,setUpdate,setOrder, setError ,setMyOrders,setAllOrders } = orderSlice.actions;

export default orderSlice.reducer;