import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    transactions:null,
    financeloading:false,
    error:null
}

const financeSlice = createSlice({
    name:"Finance",
    initialState,
    reducers:{
        setTransactions:(state,action)=>{
            state.financeloading = false;
            state.error = null;
            state.transactions = action.payload;
        },
        setLoading:(state,action)=>{
            state.financeloading = action.payload;
        },
        setError:(state,action)=>{
            state.error = action.payload;
        }
    }
})

export const { setTransactions, setLoading, setError } = financeSlice.actions;

export default financeSlice.reducer;