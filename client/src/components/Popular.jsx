import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Fetch_Popular } from "../redux/action/productAction";
import Loader from "./Loader";
import { Link } from "react-router-dom";
import Starr from "./Starr";

const Popular = () => {
    const {popular,popularloading} = useSelector((state)=>state.Product);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(Fetch_Popular());
    },[dispatch])
  return (
    <div>
        <div className="wrapper">
        <div className="hero-sec bg-[url('https://ndbatteries.com/wp-content/uploads/2021/10/Where-Exactly-Can-the-Technology-be-Used.jpg')] bg-cover bg-no-repeat bg-center h-[400px]">

</div>
<div className="products max-w-7xl mx-auto px-2">
    <h2 className=" text-center my-10 font-bold text-2xl font-sans md:text-4xl">Popular Products</h2>
{popularloading ? (<Loader/>):(
                <div className="cards grid min-[900px]:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-6 mt-10">
                {popular?.slice(0,8).map((item,index)=>{
                  return(
                    <div data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={`${index*50}`} key={index} className="card relative overflow-hidden">
                        <div className=" absolute top-2 md:top-4 -left-6 md:-left-6 -rotate-45 bg-yellow-500 text-white px-6 md:px-8 py-1">
                            <p className=" font-[300] font-sans text-xs md:text-base">Popular</p>
                        </div>
                    <Link to={`/detail/${item._id}`}><img src={item.images[0]} className="w-full aspect-square object-cover" alt="" /></Link>
                    <div className="content p-2">
                      <p className=" font-[350] max-sm:text-xs">{item.title.slice(0,20)}</p>
                      <div>
                      <Starr stars={item.rating}/>
                    </div>
                      <p>${item.price}</p>
                    </div>
                  </div>
                  )
                })}
                </div>
              )}
</div>
        </div>
    </div>
  )
}

export default Popular