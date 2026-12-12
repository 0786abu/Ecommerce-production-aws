import axios from "axios";
import { setCreate, setCreateLoading, setDelete, setDiscounted, setDiscountLoading, setError, setLoading, setpopuarloading, setpopular, setProduct, setProducts, setRating, setRatingLoading, setUpdate } from "../slice/productSlice";
import { toast } from "react-toastify";

export const Fetch_Products = (category,brand,minPrice,maxPrice,keyword)=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const queryParams = new URLSearchParams();
        if(category) queryParams.append("category", category);
        if(brand) queryParams.append("brand", brand);
        if(minPrice) queryParams.append("minPrice", minPrice);
        if(maxPrice) queryParams.append("maxPrice", maxPrice);
        if(keyword) queryParams.append("keyword", keyword);
        const {data} = await axios.get(`/api/product/products?${queryParams.toString()}`);
        dispatch(setProducts(data.products))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}

export const Fetch_Product = (id)=>async(dispatch)=>{
    dispatch(setLoading())
    try {
        const {data} = await axios.get(`/api/product/product/${id}`);
        dispatch(setProduct(data.product))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const Fetch_Popular = ()=>async(dispatch)=>{
    dispatch(setpopuarloading())
    try {
        const {data} = await axios.get(`/api/product/popular`);
        dispatch(setpopular(data.products))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const Fetch_Discounted = ()=>async(dispatch)=>{
    dispatch(setDiscountLoading())
    try {
        const {data} = await axios.get(`/api/product/discounted`);
        dispatch(setDiscounted(data.products))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const Create_Rating = (id,rate,close)=>async(dispatch)=>{
    dispatch(setRatingLoading())
    try {
        const {data} = await axios.put(`/api/product/rating/${id}`,rate,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        dispatch(setRating(data.product))
        toast(data.message)
        close()
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
       toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally{
        dispatch(setRatingLoading(false))
    }
}
export const Craete_Product = (productt)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.post(`/api/product/create`,productt,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        dispatch(setCreate(data.product))
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
       toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally{
        dispatch(setCreateLoading(false))
    }
}
export const Update_product = (productt,id)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.put(`/api/product/update/${id}`,productt,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        dispatch(setUpdate(data.product))
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
       toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally{
        dispatch(setCreateLoading(false))
    }
}
export const Delete_Productt = (id)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.delete(`/api/product/delete/${id}`,{
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        dispatch(setDelete(data.product))
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
       toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally{
        dispatch(setCreateLoading(false))
    }
}