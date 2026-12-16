import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    products:[],
    popular:[],
    discounted:[],
    product:null,
    loading:false,
    popularloading:false,
    discloading:false,
    ratingloading:false,
    createloading:false,
    error:null
}

const productSlice = createSlice({
    name:"Product",
    initialState,
    reducers:{
        setProducts:(state,action)=>{
            state.loading = false;
            state.error = null;
            state.products = action.payload;
        },
        setCreate:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.products.push(action.payload);
        },
        setUpdate:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.products = state.products.map((product)=>product._id === action.payload._id? action.payload : product);
            if(state.product?._id === action.payload._id) state.product = action.payload;
        },
        setDelete:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.products = state.products.filter((product)=>product._id !== action.payload._id);
        },
        setProduct:(state,action)=>{
            state.loading = false;
            state.error = null;
            state.product = action.payload;
        },
        setpopular:(state,action)=>{
            state.popularloading = false;
            state.error = null;
            state.popular = action.payload;
        },
        setDiscounted:(state,action)=>{
            state.discloading = false;
            state.error = null;
            state.discounted = action.payload;
        },
        setRating:(state,action)=>{
            state.loading = false;
            state.error = null;
            state.product = action.payload;
            state.products = state.products.map((product)=>product._id === action.payload._id? action.payload: product);
        },
        setLoading:(state)=>{
            state.loading = true;
        },
        setDiscountLoading:(state)=>{
            state.discloading = true;
        },
        setpopuarloading:(state)=>{
            state.popularloading = true;
        },
        setRatingLoading:(state,action)=>{
            if(action.payload === undefined){
                state.ratingloading = true;
            }else{
                state.ratingloading = action.payload;
            }
        },
        setCreateLoading:(state,action)=>{
            if(action.payload === undefined){
                state.createloading = true;
            }else{
                state.createloading = action.payload;
            }
        },
        setError:(state,action)=>{
            state.error = action.payload;
            state.loading = false;
            state.popularloading = false;
            state.discloading = false;
        }
    }
})

export const {setProducts, setLoading,setCreate,setDelete,setCreateLoading,setUpdate, setError, setProduct, setRating,setRatingLoading, setpopuarloading, setpopular,setDiscountLoading, setDiscounted} = productSlice.actions;

export default productSlice.reducer;
