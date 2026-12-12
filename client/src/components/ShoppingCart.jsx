import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { Decrement_Item, Fetch_Carts, Increment_Item, Remove_Cartt } from "../redux/action/cartAction";
import Loader from "./Loader";
import { Link } from "react-router-dom";


const ShoppingCart = () => {
    const {carts,cartloading,in_decloading} = useSelector((state)=>state.Cart);
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(Fetch_Carts());
    },[dispatch])
   const Increment = (id)=>{
         dispatch(Increment_Item(id))
       }
   const Decrement = (id)=>{
         dispatch(Decrement_Item(id))
       }
       const handledelete = (id)=>{
         dispatch(Remove_Cartt(id))
       }

       const subtotal = carts?.reduce((acc,item)=>acc+item.price*item.quantity,0)
       const taxPrice = Math.ceil(subtotal / 100) * 15
       const shippingPrice = subtotal>1000 ? 0 : 10
       const totalPrice = subtotal + taxPrice + shippingPrice

       const handleprice = ()=>{
        const pricing = {
           subtotal,
           taxPrice,
           shippingPrice,
           totalPrice
        }
        localStorage.setItem('price',JSON.stringify(pricing))  
       }
  return (
    <div>
     {cartloading ? (<Loader/>): carts?.length===0 ? (<div className=" flex justify-center items-center h-[90vh]">
        <div>
        <img src="/images/cart2.webp" className="w-full object-cover" alt="" />
        </div>

     </div>):(
         <div className="font-sans max-w-4xl min-h-screen max-md:max-w-xl mx-auto p-4">
         <h1 className="text-2xl font-bold text-gray-800">Your Cart</h1>
         <div className="grid md:grid-cols-3 gap-4 mt-8">
           <div className="md:col-span-2 space-y-4">
            {carts?.map((item)=>{
               return(
                   <div key={item._id} className="flex gap-4 bg-white px-4 py-6 rounded-md shadow-[0_2px_12px_-3px_rgba(61,63,68,0.3)]">
                   <div className="flex gap-4">
                     <div className="w-28 h-28 max-sm:w-20 max-sm:h-24 shrink-0">
                       <img src={item.image} className="w-full h-full object-cover" />
                     </div>
                     <div className="flex flex-col gap-4">
                       <div>
                         <h3 className="text-sm sm:text-base font-bold text-gray-800">Stylish Golden Watch</h3>
                         <p className="text-sm font-semibold text-gray-500 mt-2 flex items-center gap-2">Color: <span className="">{item.color}</span></p>
                         <p className="text-sm font-semibold text-gray-500 mt-2 flex items-center gap-2">price: <span className="">${item.price}</span></p>
                       </div>
                       <div className="mt-auto flex items-center gap-3">
                         <button disabled={in_decloading} onClick={()=>Decrement(item._id)} type="button" className={`flex items-center justify-center w-5 h-5 bg-gray-400 outline-none rounded-full ${in_decloading ? "cursor-not-allowed":""}`}>
                           <svg xmlns="http://www.w3.org/2000/svg" className="w-2 fill-white" viewBox="0 0 124 124">
                             <path d="M112 50H12C5.4 50 0 55.4 0 62s5.4 12 12 12h100c6.6 0 12-5.4 12-12s-5.4-12-12-12z" data-original="#000000" />
                           </svg>
                         </button>
                         <span className="font-bold text-sm leading-[18px]">{item.quantity}</span>
                         <button disabled={in_decloading} onClick={()=>Increment(item._id)} type="button" className={`flex items-center justify-center w-5 h-5 bg-gray-800 outline-none rounded-full ${in_decloading ? "cursor-not-allowed":""}`}>
                           <svg xmlns="http://www.w3.org/2000/svg" className="w-2 fill-white" viewBox="0 0 42 42">
                             <path d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z" data-original="#000000" />
                           </svg>
                         </button>
                       </div>
                     </div>
                   </div>
                   <div className="ml-auto flex flex-col">
                     <div className="flex items-start gap-4 justify-end">
                       <button disabled={in_decloading}>
                       <svg onClick={()=>handledelete(item._id)} xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 fill-gray-400 hover:fill-red-600 inline-block ${in_decloading ? "cursor-not-allowed":"cursor-pointer"}`} viewBox="0 0 24 24">
                         <path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z" data-original="#000000" />
                         <path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z" data-original="#000000" />
                       </svg>
                       </button>
                     </div>
                     <h3 className="text-sm sm:text-base font-bold text-gray-800 mt-auto">${item.price*item.quantity}</h3>
                   </div>
                 </div>
               )
            })}
           </div>
           <div className="bg-white rounded-md px-4 py-6 h-max shadow-[0_2px_12px_-3px_rgba(61,63,68,0.3)]">
             <ul className="text-gray-800 space-y-4">
               <li className="flex flex-wrap gap-4 text-sm">Subtotal <span className="ml-auto font-bold">${subtotal}</span></li>
               <li className="flex flex-wrap gap-4 text-sm">Shipping <span className="ml-auto font-bold">${shippingPrice}</span></li>
               <li className="flex flex-wrap gap-4 text-sm">Tax <span className="ml-auto font-bold">${taxPrice}</span></li>
               <hr className="border-gray-300" />
               <li className="flex flex-wrap gap-4 text-sm font-bold">Total <span className="ml-auto">${totalPrice}</span></li>
             </ul>
             <div className="mt-8 space-y-2">
              <Link to="/confirm">
              <button type="button" onClick={handleprice} className="text-sm px-4 py-2.5 w-full font-semibold tracking-wide bg-gray-800 hover:bg-gray-900 text-white rounded-md">Check-out</button>
              </Link>
               <button type="button" className="text-sm px-4 py-2.5 w-full font-semibold tracking-wide bg-transparent hover:bg-gray-100 text-gray-800 border border-gray-300 rounded-md">Continue Shopping</button>
             </div>
           </div>
         </div>
       </div>
     )}

    </div>
  )
}

export default ShoppingCart