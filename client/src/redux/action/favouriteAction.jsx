import axios from "axios"
import { setAddLoading, setAddToFavourites, setDelLoading, setError, setFavourites, setLoading, setRemoveFromFavourites } from "../slice/favouriteSlice";
import { toast } from "../../components/toast/toast";

export const Create_favourite = (fav)=>async(dispatch)=>{
    dispatch(setAddLoading())
    try {
        const {data} = await axios.post("http://localhost:4800/favourite/create",fav,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        dispatch(setAddToFavourites(data.favourite));
        toast(data.message);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error);
    } finally {
        dispatch(setAddLoading(false));
    }
}
export const Fetch_Favourites = ()=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get("http://localhost:4800/favourite/favourites",{
            withCredentials: true
        });
        dispatch(setFavourites(data.favourites));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
    }
}

export const Delete_Favourite = (id)=>async(dispatch)=>{
    dispatch(setDelLoading())
    try {
        const {data} = await axios.delete(`http://localhost:4800/favourite/delete/${id}`,{
            withCredentials: true
        });
        dispatch(setRemoveFromFavourites(data.favourite));
        toast(data.message);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error));
        toast.error(error?.response?.data?.message || error?.response?.data?.error);
    } finally {
        dispatch(setDelLoading(false));
    }
}
