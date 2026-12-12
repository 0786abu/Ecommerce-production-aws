import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { Delete_Favourite, Fetch_Favourites } from "../redux/action/favouriteAction";
import Loader from "./Loader";
import { Delete, RemoveRedEye } from "@mui/icons-material";
import { Link } from "react-router-dom";


const Favourites = () => {
    const {favourites,favloading,delloading} = useSelector((state=>state.Favourite));
    const dispatch = useDispatch();
    const [favID, setFavID] = useState("")
    const handledelete = (id)=>{
      setFavID(id)
        dispatch(Delete_Favourite(id))
    }

    useEffect(()=>{
        dispatch(Fetch_Favourites())
    },[dispatch])
  return (
    <div>
       {favloading ? (<Loader/>) : favourites?.length===0 ? (<div className=" flex justify-center items-center h-[90vh]">
        <div>
        <img src="/images/cart2.webp" className="w-full object-cover" alt="" />
        </div>
       </div>):(
         <div className="wrapper mx-2 my-20">
             <h2 className="text-2xl font-[700] text-center my-6 font-sans text-gray-800">Whish list</h2>
         <div className="cards grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 max-w-7xl mx-auto gap-2 md:gap-4">
           {favourites?.map((item)=>{
               return(
               <div key={item._id} className="card">
                   <div className=" relative">
                   <img src={item.image} className="aspect-square w-full" alt="" />
                   <div className=" absolute top-2 right-2 cursor-pointer">
                    <Link to={`/detail/${item.productid}`}><RemoveRedEye sx={{":hover":{color:"#F59E0B",transition:"ease-in-out 0.4s"}}}/></Link>
                   </div>
                   <div className=" absolute top-2 left-2 cursor-pointer">
                    {item._id === favID && delloading ? "...":<Delete onClick={()=>handledelete(item._id)} sx={{":hover":{color:"#F59E0B",transition:"ease-in-out 0.4s"}}}/>}
                   </div>
                   </div>
                   <div className="p-2">
                       <p className=" max-[500px]:text-xs">{item.title}</p>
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

export default Favourites
