import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Fetch_Products } from "../redux/action/productAction";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import Loader from "./Loader";
import { AutoAwesomeMosaic } from "@mui/icons-material";
import Starr from "./Starr";



const categories = [
  "Computers Monitor & Laptop",
  "Wireless & Watches",
  "Ipad Phone & Tablets",
  "Camera Bluetooth & Headset",
  "Planer & Virtual",
  "Spinning Reel & Kettle",
  "Exercise Bike & Shaver Clean"
]
const brands = [
  "Sony",
  "Logitech",
  "Samsung",
  "Apple",
  "Deepcool",

]
const Shop = () => {
  const dispatch = useDispatch();
  const {products,loading} = useSelector((state) => state.Product);
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [minPrice, setMinPrice] = useState();
  const [maxPrice, setMaxPrice] = useState();
  const [hoverMouse, setHoverMouse] = useState("");
  const onmousehover = (id)=>{
    setHoverMouse(id);
  }

  const clearHover = ()=>{
    setHoverMouse("");
  }

  useEffect(()=>{
    if(category || brand || minPrice || maxPrice){
      dispatch(Fetch_Products(category, brand, minPrice, maxPrice));
    }else{
      dispatch(Fetch_Products())
    }
  },[dispatch, category, brand, minPrice, maxPrice])
  const clearFilter = ()=>{
    setCategory("");
    setBrand("");
    setMinPrice("");
    setMaxPrice("");
    window.scrollTo({
      top: 200,
      behavior: 'smooth'
  });
  }

  return (
    <div className=" min-h-screen">
      <div className="wrapper">
        <h2 className=" text-2xl font-bold font-sans text-center my-6">Total Results ({products?.length})</h2>
        <div className="hsop-wrapper my-20 max-w-7xl mx-auto px-2 max-sm:flex-col flex gap-6">
          <div  data-aos="fade-down" data-aos-duration="1000" data-aos-delay="200" className="sec-1 max-sm:hidden max-[900px]:w-[350px] w-[400px]">
          <div className="wrapper sticky top-6">
          <h1 className=" text-xl font-[600] font-sans mt-2 mx-4 mb-4">Fetch By Filters</h1>
            <div className=" mx-2 md:mx-4 mt-2">
              <h2 className=" text-lg  font-[600]">Categories</h2>
              {categories.map((cate,index)=>{
                return(
                  <div key={index} className=" m-2 space-x-2">
                    <input type="checkbox" id={cate} value={cate} onChange={(e)=>setCategory(e.target.value)} checked={category === cate} name={cate} />
                    <label htmlFor={cate} className=" text-gray-600 font-sans font-[300] max-[900px]:text-sm">{cate}</label>
                  </div>
                )
              })}
            </div>
            <div className=" mx-2 md:mx-4 mt-2">
              <h2 className=" text-lg  font-[600]">Brand</h2>
              {brands.map((brd,index)=>{
                return(
                  <div key={index} className=" m-2 space-x-2">
                    <input type="checkbox" id={brd} name={brd} value={brd} checked={brand === brd} onChange={(e)=>setBrand(e.target.value)} />
                    <label htmlFor={brd} className=" text-gray-600 font-sans font-[300] max-[900px]:text-sm">{brd}</label>
                  </div>
                )
              })}
            </div>
            <div className="mx-2 md:mx-4 mt-2">
              <h2 className=" text-lg font-[600]">Pricing</h2>
              <div className=" flex gap-4 mt-1">
                <input type="number" placeholder="Min" value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} className=" border outline-none h-8 rounded-md pl-2 w-24" min={0} />
                <input type="number" placeholder="Max" value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} className=" border outline-none h-8 rounded-md pl-2 w-24" min={0} />
              </div>
            </div>
            <div className=" mt-4 mx-2 md:mx-4">
              <Button variant="contained" onClick={clearFilter}>Clear filter</Button>
            </div>
          </div>
          </div>
          <div className="sec-1-1 sm:hidden">
            <div className=" flex gap-2 items-center">
             <div className=" w-full relative">
              <div className=" absolute top-[50%] translate-y-[-50%] left-1">
                <AutoAwesomeMosaic/>
              </div>
             <select name="" id="" value={category} onChange={(e)=>setCategory(e.target.value)} className="pl-6 border outline-none h-10 w-full">
                <option value="">Categories</option>
                {categories.map((cate,index)=>(
                  <option key={index} value={cate}>{cate}</option>
                ))}
              </select>
             </div>
             <div className=" w-full relative">
             <div className=" absolute top-[50%] translate-y-[-50%] left-1">
                <AutoAwesomeMosaic/>
              </div>
             <select name="" id="" value={brand} onChange={(e)=>setBrand(e.target.value)} className="pl-6 border outline-none h-10 w-full">
                <option value="">Brand</option>
                {brands.map((cate,index)=>(
                  <option key={index} value={cate}>{cate}</option>
                ))}
              </select>
             </div>
            </div>
            <div className=" mt-2">
            <div className=" flex gap-4 mt-1 w-full">
                <input type="number" placeholder="Min price" value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} className=" border outline-none h-8 rounded-md pl-2   w-full" min={0} />
                <input type="number" placeholder="Max price" value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} className=" border outline-none h-8 rounded-md pl-2   w-full" min={0} />
              </div>
              <div className=" w-full mt-2"><Button onClick={clearFilter} variant="contained" sx={{width:"100%"}}>Clear Filter</Button></div>
            </div>
          </div>
          <div  data-aos="fade-down" data-aos-duration="1000" data-aos-delay="400" className="sec-2 w-full">
            {loading ? (<Loader/>): products?.length===0 ? (<div className=" flex justify-center items-center h-[60vh]">
              <h2 className=" text-2xl font-[700] font-sans">No Product Yet</h2>
            </div>):(
              <div className="cards grid min-[900px]:grid-cols-3 grid-cols-2 gap-4">
              {products?.map((p)=>{
                return(
                  <div key={p._id} className="card">
                 <Link to={`/detail/${p._id}`}>
                 <img src={`${hoverMouse===p._id ? p.images[1]:p.images[0]}`} onMouseEnter={()=>onmousehover(p._id)} onMouseLeave={clearHover} alt="" className="duration-300 transition-all w-full aspect-square object-cover" />
                 </Link>
                  <div className="content p-2">
                    <p className=" font-[600] font-sans max-[450px]:text-xs">{p.title.slice(0,20)}</p>
                    <div>
                      <Starr stars={p.rating}/>
                    </div>
                   {p.discount>0 ? (
                     <div className=" flex gap-2 items-center">
                     <p className=" text-black">${Math.ceil(p.price * (1 - p.discount / 100))}</p>
                     <p className=" line-through text-gray-400">${p.price}</p>
                     </div>
                   ):(<p>${p.price}</p>)}
                  </div>
                </div>
                )
              })}
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shop