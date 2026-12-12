import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Create_Rating, Fetch_Product, Fetch_Products } from "../redux/action/productAction";
import Loader from "./Loader";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Button, Rating } from "@mui/material";
import { Add_to_Cart } from "../redux/action/cartAction";
import Starr from "./Starr";
import { Create_favourite } from "../redux/action/favouriteAction";
import Review from "./Reviews";


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };


const Detail = () => {
    const {id} = useParams();
    const {product,products,loading,ratingloading} = useSelector((state)=>state.Product);
    const {cartloading} = useSelector((state)=>state.Cart);
    const {addloading} = useSelector((state)=>state.Favourite);
    const [related, setRelated] = useState([]);
    const dispatch = useDispatch();
    const [mainImage, setMainImage] = useState();
    const [quantity, setQuantity] = useState(1);
    const [color, setColor] = useState("");
    const [message, setMessage] = useState("");
    const [rating, setRating] = useState();
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const Price = Math.ceil(product?.price*(1-product?.discount/100))

    const increament = ()=>{
        if(quantity < product?.stock){
            setQuantity(prev=>prev+1)
        }
    }
    const decreament = ()=>{
        if(quantity > 1){
            setQuantity(prev=>prev-1)
        }
    }
    const handlesubmit = (e)=>{
      e.preventDefault();
      const ratt = {
        rating,message
      }
      dispatch(Create_Rating(id,ratt,handleClose))
    }
    const AddToCart = ()=>{
      const CartData = {
        productid:product?._id,
        title: product?.title,
        category: product?.category,
        image: product?.images[0],
        quantity: quantity,
        brand: product?.brand,
        price: Price,
        color:color
      }
      dispatch(Add_to_Cart(CartData))
    }
    const AddToFav = ()=>{
      const FavData = {
        productid:product?._id,
        title: product?.title,
        category: product?.category,
        image: product?.images[0],
        brand: product?.brand,
        price: product?.price,
      }
      dispatch(Create_favourite(FavData))
    }

useEffect(()=>{
    dispatch(Fetch_Product(id))
    dispatch(Fetch_Products())
},[dispatch,id])
useEffect(()=>{
  const relate = products?.filter((item)=>item.category === product?.category && product?._id!== item._id);
  setRelated(relate)
},[products,product])
useEffect(()=>{
    if(product&&product.images&&product.images.length>0){
        setMainImage(product.images[0])
    }
},[product])
  return (
    <div>
          <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h5" component="h2">
            Create Review
          </Typography>
         
         <div className=" mt-6">
          <form action="" className=" space-y-2" onSubmit={handlesubmit}>
            <div>
              <Rating value={rating} onChange={(e)=>setRating(e.target.value)}/>
            </div>
            <div>
              <textarea name="" placeholder="Enter Comment" value={message} onChange={(e)=>setMessage(e.target.value)} id="" className=" min-h-[30px] border outline-none w-full p-1"></textarea>
            </div>
            <div>
              <Button variant="contained" type="submit">{ratingloading ? "Loading...":"Submit"}</Button>
            </div>
          </form>
         </div>
        </Box>
      </Modal>
      {loading ? (<Loader/>):(
          <div className="wrapper min-h-screen my-10">
          <div className="font-[sans-serif] p-4 mb-20">
     <div className="lg:max-w-6xl max-w-xl mx-auto">
       <div className="grid items-start grid-cols-1 lg:grid-cols-2 gap-8 max-lg:gap-12 max-sm:gap-8">
         <div className="w-full lg:sticky top-0">
           <div className="flex flex-col gap-4">
             <div className="bg-white shadow p-2">
               <img src={mainImage} alt="Product" className="w-full aspect-square object-cover" />
             </div>
             <div className=" p-2 w-full max-w-full overflow-auto">
               <div className="flex justify-evenly flex-row gap-4 shrink-0">
                 {product?.images?.map((img,index)=><img key={index} onClick={()=>setMainImage(img)} src={img} alt="Product1" className="w-20 h-20 aspect-square object-cover cursor-pointer shadow-md border-b-2 border-black" />)}
               </div>
             </div>
           </div>
         </div>
         <div className="w-full">
           <div>
             <h3 className="text-lg sm:text-xl font-bold text-gray-800">{product?.title}</h3>
             <div className="flex items-center gap-3 mt-1">
               <div className="flex items-center gap-1">
                 <Starr stars={product?.rating}/>
               </div>
               <span className="text-gray-600 font-[300] font-sans">|</span>
               <p className="text-sm text-gray-600 font-[300] font-sans">{product?.rating} Rating</p>
               <span className="text-gray-600 font-[300] font-sans">|</span>
               <p className="text-sm text-gray-600 font-[300] font-sans">{product?.numofreview} Reviews</p>
             </div>
             <div className="mt-2">
               <p className="text-gray-600 font-[300] font-sans mt-1 text-sm lg:text-base">{product?.description}</p>
             </div>
             <select name="" id="" value={color} onChange={(e)=>setColor(e.target.value)} className=" w-full border outline-none h-10 rounded-sm mt-4">
               <option value="">Select Color</option>
               {product?.colors?.map((color,index)=>{
                  return <option key={index} value={color}>{color}</option>
               })}
             </select>
            {product?.discount>0 ? (
                <div className="flex items-center flex-wrap gap-2 mt-4">
                <p className="text-gray-500 text-base"><strike>${product?.price}</strike></p>
                <h4 className="text-purple-800 text-2xl sm:text-3xl font-bold">${Math.ceil(product?.price * (1 - product?.discount / 100))}</h4>
                <div className="flex py-1 px-2 bg-purple-600 font-semibold !ml-4">
                  <span className="text-white text-sm">save {product?.discount}%</span>
                </div>
              </div>
            ):( <h4 className="text-purple-800 text-2xl sm:text-3xl font-bold mt-4">${product?.price}</h4>)}
             <div>
               <h4 className="text-base mt-4 text-gray-500 font-semibold"><span className=" text-black">Category :</span><span className="text-gray-800 font-[300] font-sans ml-1">{product?.category}</span></h4>
               <h4 className="text-base mt-4 text-gray-500 font-semibold"><span className=" text-black">Brand :</span><span className="text-gray-800 font-[300] font-sans ml-1">{product?.brand}</span></h4>
               <h4 className="text-base mt-4 text-gray-500 font-semibold"><span className=" text-black">Stock :</span><span className="text-gray-800 font-[300] font-sans ml-1">{product?.stock}</span></h4>
             </div>
           </div>
           <hr className="my-6 border-gray-300" />
           <div>
             <div className="flex gap-2 items-center border border-gray-300 bg-white px-3 py-2.5 w-max">
               <button onClick={decreament} type="button" className="border-none outline-none">
                 <svg xmlns="http://www.w3.org/2000/svg" className="w-2.5 h-2.5" viewBox="0 0 121.805 121.804">
                   <path d="M7.308 68.211h107.188a7.309 7.309 0 0 0 7.309-7.31 7.308 7.308 0 0 0-7.309-7.309H7.308a7.31 7.31 0 0 0 0 14.619z" data-original="#000000" />
                 </svg>
               </button>
               <span className="text-gray-800 text-sm font-semibold px-3">{quantity}</span>
               <button onClick={increament} type="button" className="border-none outline-none">
                 <svg xmlns="http://www.w3.org/2000/svg" className="w-2.5 h-2.5" viewBox="0 0 512 512">
                   <path d="M256 509.892c-19.058 0-34.5-15.442-34.5-34.5V36.608c0-19.058 15.442-34.5 34.5-34.5s34.5 15.442 34.5 34.5v438.784c0 19.058-15.442 34.5-34.5 34.5z" data-original="#000000" />
                   <path d="M475.392 290.5H36.608c-19.058 0-34.5-15.442-34.5-34.5s15.442-34.5 34.5-34.5h438.784c19.058 0 34.5 15.442 34.5 34.5s-15.442 34.5-34.5 34.5z" data-original="#000000" />
                 </svg>
               </button>
             </div>
             <div className="mt-4 flex gap-4 justify-center">
               <button onClick={AddToCart} type="button" className="px-4 py-3 w-[50%] border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-sm font-semibold">{cartloading ? "Loading...":"Add to cart"}</button>
               <button onClick={AddToFav} type="button" className="px-4 py-3 w-[50%] border border-purple-600 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold">{addloading ? "loading...":"Add To Favourite"}</button>
             </div>
             <div className=" w-full mt-2">
             <button onClick={handleOpen} type="button" className="px-4 py-3 w-full border border-purple-600 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold">Submit review</button>
             </div>
           </div>
           <hr className="my-6 border-gray-300" />
           {/* <div>
             <h3 className="text-lg sm:text-xl font-bold text-gray-800">Select Delivery Location</h3>
             <p className="text-gray-500 text-sm mt-1">Enter the pincode of your area to check product availability.</p>
             <div className="flex items-center gap-2 mt-4 max-w-sm">
               <input type="number" placeholder="Enter pincode" className="bg-white px-4 py-2.5 text-sm w-full  border border-gray-300 outline-0" />
               <button type="button" className="border border-purple-600 outline-none bg-purple-600 hover:bg-purple-700 text-white  px-4 py-2.5 text-sm">Apply</button>
             </div>
           </div> */}
           <div className="flex justify-between gap-4 mt-6">
             <div className="text-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 fill-purple-600 inline" viewBox="0 0 64 64">
                 <g data-name="Layer 2">
                   <path d="M59.89 13.36 49.73 7.495a4.21 4.21 0 0 0-4.2 0l-10.163 5.867A4.213 4.213 0 0 0 33.267 17v11.733a4.213 4.213 0 0 0 2.1 3.637L45.53 38.24a4.217 4.217 0 0 0 4.2 0l10.161-5.867a4.213 4.213 0 0 0 2.1-3.637V17a4.212 4.212 0 0 0-2.1-3.64zm-1.5 15.372a.6.6 0 0 1-.3.52L47.931 35.12a.62.62 0 0 1-.26.07V24.697a2.4 2.4 0 0 0-1.125-2.031l-9.56-6.008a.593.593 0 0 1 .181-.18l10.163-5.866a.592.592 0 0 1 .299-.08.607.607 0 0 1 .3.08l10.161 5.865a.6.6 0 0 1 .3.521zm-4.07 16.024H42.452a5.977 5.977 0 0 0-.583-2.565 5.581 5.581 0 0 0-3.348-2.926l-9.75-3.084a6.558 6.558 0 0 0-4.028.017l-8.899 2.882a4.2 4.2 0 0 0-3.797-2.433H6.21a4.2 4.2 0 0 0-4.2 4.2v15.73a4.2 4.2 0 0 0 4.2 4.2h5.838a4.192 4.192 0 0 0 3.96-2.858h6.75a1.92 1.92 0 0 1 .815.193l7.331 3.006a11.425 11.425 0 0 0 7.649.353l15.76-4.81a7.12 7.12 0 0 0 4.835-6.96 4.93 4.93 0 0 0-4.827-4.945zM12.647 56.578a.6.6 0 0 1-.6.6H6.21a.6.6 0 0 1-.6-.6V40.852a.6.6 0 0 1 .6-.6h5.838a.6.6 0 0 1 .6.6zm40.518-3.324-15.663 4.778a7.84 7.84 0 0 1-5.233-.24l-7.262-2.974a5.428 5.428 0 0 0-2.247-.498h-6.515V42.74l9.6-3.12a2.98 2.98 0 0 1 1.83-.008l9.749 3.084a2.009 2.009 0 0 1 1.2 1.07 2.407 2.407 0 0 1 .089 1.894 1.966 1.966 0 0 1-2.064 1.338l-8.572-1.2a1.8 1.8 0 0 0-.502 3.565l8.573 1.2a5.406 5.406 0 0 0 5.152-2.209h13.02a1.334 1.334 0 0 1 1.231 1.417c0 .047 0 .094.006.14a3.445 3.445 0 0 1-2.392 3.343zM21.62 32.167a1.8 1.8 0 0 0 1.8-1.8V29a1.578 1.578 0 0 0 .227-.022 5.214 5.214 0 0 0-.36-10.416h-3.058a1.628 1.628 0 0 1-.01-3.257h5.89a1.8 1.8 0 0 0 0-3.6h-2.69v-1.356a1.8 1.8 0 0 0-3.6 0v1.395a5.202 5.202 0 0 0 .048 10.38 1.81 1.81 0 0 0 .36.036h3.054a1.627 1.627 0 1 1 0 3.254H16.52a1.8 1.8 0 0 0 0 3.6h3.3v1.357a1.8 1.8 0 0 0 1.8 1.796z" data-original="#000000" />
                   <path d="M8.764 32.376a1.8 1.8 0 0 0 1.411-2.914 14.578 14.578 0 0 1-3.15-9.102 14.724 14.724 0 0 1 24.7-10.836 1.8 1.8 0 0 0 2.435-2.65A18.326 18.326 0 0 0 7.345 31.692a1.8 1.8 0 0 0 1.42.685z" data-original="#000000" />
                 </g>
               </svg>
               <p className="text-gray-500 text-xs sm:text-sm mt-3">COD available</p>
             </div>
             <div className="text-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 fill-purple-600 inline" viewBox="0 0 100 100">
                 <path d="M98 50c0 26.467-21.533 48-48 48S2 76.467 2 50c0-1.658 1.342-3 3-3s3 1.342 3 3c0 23.159 18.841 42 42 42s42-18.841 42-42S73.159 8 50 8c-11.163 0-21.526 4.339-29.322 12H32c1.658 0 3 1.342 3 3s-1.342 3-3 3H14c-1.658 0-3-1.342-3-3V5c0-1.658 1.342-3 3-3s3 1.342 3 3v10.234C25.851 6.786 37.481 2 50 2c26.467 0 48 21.533 48 48zM77 38v27c0 1.251-.776 2.37-1.945 2.81l-24 9a3.04 3.04 0 0 1-2.11 0l-24-9A3.003 3.003 0 0 1 23 65V38c0-1.251.776-2.37 1.945-2.81l24-9a3.036 3.036 0 0 1 2.109 0l24 9A3.002 3.002 0 0 1 77 38zm-42.457 0L50 43.795 65.457 38 50 32.205zM29 62.92l18 6.75V49.08l-18-6.75zm42 0V42.33l-18 6.75v20.59z" data-original="#000000" />
               </svg>
               <p className="text-gray-500 text-xs sm:text-sm mt-3">15-Day Return Policy</p>
             </div>
             <div className="text-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 fill-purple-600 inline" viewBox="0 0 32 32">
                 <g data-name="Layer 24">
                   <path d="m31.385 15.434-3.33-5.55a1.11 1.11 0 0 0-.955-.544h-6.66V8.23a1.11 1.11 0 0 0-1.11-1.11h-2.22a1.11 1.11 0 0 0 0 2.22h1.11v13.32h-7.837a3.863 3.863 0 0 0-5.416 0H2.68v-5.55a1.11 1.11 0 0 0-2.22 0v6.66a1.11 1.11 0 0 0 1.11 1.11h2.276a4.44 4.44 0 0 0 0 .555 3.885 3.885 0 0 0 7.77 0 4.44 4.44 0 0 0-.056-.555h8.991a4.44 4.44 0 0 0-.056.555 3.885 3.885 0 0 0 7.77 0 4.44 4.44 0 0 0-.055-.555h2.22a1.11 1.11 0 0 0 1.11-1.11V16a1.11 1.11 0 0 0-.155-.566zm-2.92-.544H24.88v-3.33h1.587zM7.675 27.1a1.665 1.665 0 1 1 1.665-1.665A1.665 1.665 0 0 1 7.675 27.1zm16.65 0a1.665 1.665 0 1 1 1.665-1.665 1.665 1.665 0 0 1-1.665 1.665zm2.708-4.44a3.863 3.863 0 0 0-5.416 0H20.44v-11.1h2.22V16a1.11 1.11 0 0 0 1.11 1.11h5.55v1.11h-1.11a1.11 1.11 0 0 0 0 2.22h1.11v2.22z" data-original="#000000" />
                   <path d="M7.12 16A6.66 6.66 0 1 0 .46 9.34 6.66 6.66 0 0 0 7.12 16zm0-11.1a4.44 4.44 0 1 1-4.44 4.44A4.44 4.44 0 0 1 7.12 4.9z" data-original="#000000" />
                   <path d="M7.12 10.45h2.22a1.11 1.11 0 0 0 0-2.22H8.23V7.12a1.11 1.11 0 0 0-2.22 0v2.22a1.11 1.11 0 0 0 1.11 1.11z" data-original="#000000" />
                 </g>
               </svg>
               <p className="text-gray-500 text-xs sm:text-sm mt-3">Free Delivery On Orders Above $1000</p>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
   {related.length>0 && (
    <div className="popular-products mt-20 max-w-7xl mx-auto p-2">
    <h2 className=" text-4xl font-[700] border-l-4 border-orange-600 pl-4">Related Products</h2>
      <div className="cards grid min-[900px]:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-6 mt-10">
      {related?.slice(0,8).map((item,index)=>{
        return(
          <div key={index} className="card">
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
  </div>
   )}

   <div>
    {product?.reviews?.length>0 ? (
      <Review reviews={product?.reviews}/>
    ):(<h2 className=" text-center text-2xl font-sans mt-20 font-bold">No Reviews Yet</h2>)}
   </div>
   
           </div>
      )}
    </div>
  )
}

export default Detail