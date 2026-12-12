import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    favourites: [],
    favloading:false,
    delloading:false,
    addloading:false,
    error:null
}

const favouriteSlice = createSlice({
    name:"Favourite",
    initialState,
    reducers:{
        setAddToFavourites:(state,action)=>{
            state.favloading = false;
            state.error = null;
            const item = state.favourites.find(favourite=>favourite._id === action.payload._id);
            if(!item){
                state.favourites.push(action.payload);
            }
        },
        setFavourites:(state,action)=>{
            state.favloading = false;
            state.error = null;
            state.favourites = action.payload;
        },
        setRemoveFromFavourites:(state,action)=>{
            state.delloading = false;
            state.error = null;
            state.favourites = state.favourites.filter((favourite)=>favourite._id!== action.payload._id);
        },
        setLoading:(state,action)=>{
            if(action.payload === undefined){
                state.favloading = true;
            }else{
                state.favloading = action.payload;
            }
        },
        setDelLoading:(state,action)=>{
            if(action.payload === undefined){
                state.delloading = true;
            }else{
                state.delloading = action.payload;
            }
        },
        setAddLoading:(state,action)=>{
            if(action.payload === undefined){
                state.addloading = true;
            }else{
                state.addloading = action.payload;
            }
        },
        setError:(state,action)=>{
            state.error = action.payload;
        }
    }
})

export const { setAddToFavourites, setRemoveFromFavourites, setLoading, setError, setDelLoading, setAddLoading, setFavourites } = favouriteSlice.actions;

export default favouriteSlice.reducer;