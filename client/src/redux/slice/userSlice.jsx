import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    user: null,
    users:[],
    loading:false,
    authenticated:false,
    resendloading: false,
    deleteloading:false,
    error: null
}

const userSlice = createSlice({
    name: 'Auth',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.loading = false;
            state.error = null;
            state.user = action.payload;
            state.authenticated =true
        },
        setUsers: (state, action) => {
            state.loading = false;
            state.error = null;
            state.users = action.payload;
        },
        setDelete: (state, action) => {
            state.deleteloading = false;
            state.error = null;
            state.users = state.users.filter(user => user._id!== action.payload._id);
        },
        setUpdate_User: (state, action) => {
            state.loading = false;
            state.error = null;
            state.user = action.payload;
        },
        setAdmin_Update_User: (state, action) => {
            state.resendloading = false;
            state.error = null;
            const exist = state.users.find(user => user._id === action.payload._id);
            if(exist){
                state.users = state.users.map(user => user._id === action.payload._id? action.payload : user);
            }
        },
        setLoading: (state, action) => {
            if(action.payload === undefined){
                state.loading = true
            }else{
                state.loading = action.payload;
            }
        },
        setResendLoading: (state, action) => {
            if(action.payload === undefined){
                state.resendloading = true
            }else{
                state.resendloading = action.payload;
            }
        },
        setDeleteLoading: (state, action) => {
            if(action.payload === undefined){
                state.deleteloading = true
            }else{
                state.deleteloading = action.payload;
            }
        },
        setError: (state, action) => {
            state.error = action.payload;
        }
    }
})

export const { setUser, setLoading, setError,setUsers,setDelete,setDeleteLoading, setResendLoading,setUpdate_User,setAdmin_Update_User} = userSlice.actions;

export default userSlice.reducer;