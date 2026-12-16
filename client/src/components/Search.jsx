import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom"
import ProductCard from './ProductCard';
import { Fetch_Products } from "../redux/action/productAction";
import Loader from "./Loader";


const Search = () => {
    const {search} = useParams();
    const {products,loading} = useSelector((state)=>state.Product);
    const dispatch = useDispatch();

    useEffect(()=>{
        if(search){
            dispatch(Fetch_Products("","","","",search));
        }else{
            dispatch(Fetch_Products());
        }
    },[dispatch,search])
    
  return (
    <div className=" min-h-screen text-center">
        {loading ? (<Loader/>): products?.length===0 ? (
            <div className="flex justify-center items-center h-[60vh]">
                <h2 className="text-2xl font-[700] font-sans">No Product Found</h2>
            </div>
        ):(
         <div>
            <h2 className=" text-center my-6 font-bold font-sans text-3xl">Results ({products?.length})</h2>
               <div className="store-product-grid store-container mt-12 mb-20">
                 {products?.map((item)=>{
                return (
                    <ProductCard key={item._id} product={item} />
                )
            })}
            </div>
         </div>

        )}
    </div>
  )
}

export default Search
