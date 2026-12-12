import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom"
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
               <div className="grid mt-20 sm:grid-cols-3 grid-cols-2 md:grid-cols-4 gap-2 px-2 md:gap-4 max-w-7xl mx-auto">
                 {products?.map((item,index)=>{
                return (
                    <div key={index} className="card">
                    <Link to={`/detail/${item._id}`}><img src={item.images[0]} className="w-full aspect-square object-cover" alt="" /></Link>
                    <div className="content p-2">
                      <p className=" font-[350] max-sm:text-xs">{item.title.slice(0,20)}</p>
                      <p>${item.price}</p>
                    </div>
                  </div>
                )
            })}
            </div>
         </div>

        )}
    </div>
  )
}

export default Search