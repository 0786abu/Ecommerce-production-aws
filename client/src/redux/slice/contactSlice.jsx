import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    contacts:[],
    contact:null,
    createloading:false,
    contactloading:false,
    error:null
}

const contactSlice = createSlice({
    name:"Contact",
    initialState,
    reducers:{
        setCraeteContact:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.contact = action.payload;
        },
        setContacts:(state,action)=>{
            state.contactloading = false;
            state.error = null;
            state.contacts = action.payload;
        },
        setCreateLoading:(state,action)=>{
            if(action.payload===undefined){
                state.createloading = true;
            } else{
                state.createloading = false;
            }
        },
        setError:(state,action)=>{
            state.error = action.payload
        },
        setLoading:(state)=>{
            state.contactloading = true;
        },
        setDelete:(state,action)=>{
            state.createloading = false;
            state.error = null;
            state.contacts = state.contacts.filter(contact=>contact._id !== action.payload._id);
        }
    }
})

export const { setCraeteContact, setContacts, setCreateLoading, setError, setLoading, setDelete} = contactSlice.actions;

export default contactSlice.reducer;