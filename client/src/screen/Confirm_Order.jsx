import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { Fetch_Carts } from "../redux/action/cartAction";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { toast } from "../components/toast/toast";


const Confirm_Order = () => {
    const {carts} = useSelector((state)=>state.Cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [shippingInfo, setShippingInfo] = useState({
        name: '',
        country: 'PK',
        street: '',
        city: '',
        state: '',
        postal: ''
    })

    const subtotal = carts?.reduce((acc,item)=>acc+item.price*item.quantity,0);
    const shippingCharges = subtotal>1000?0:200;
    const tax = subtotal*0.15;
    const totalPrice = subtotal+shippingCharges + tax;
    const submitInfo = (e)=>{
        e.preventDefault();
        if(!shippingInfo.name ||!shippingInfo.country ||!shippingInfo.street ||!shippingInfo.city ||!shippingInfo.state ||!shippingInfo.postal){
           return toast.error("Please fill all fields");
        }
        localStorage.setItem('shippingInfo', JSON.stringify(shippingInfo));
        navigate('/payment');
    }

    useEffect(()=>{
        dispatch(Fetch_Carts());
    },[dispatch])
  return (
    <div>
        <div className="wrapper">
      <div className="font-[sans-serif] bg-white m-8 border shadow-lg">
  <div className="max-lg:max-w-xl mx-auto w-full">
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 max-lg:order-1 p-6 !pr-0 max-w-4xl mx-auto w-full">
        <div className="text-center max-lg:hidden">
          <h2 className="text-3xl font-bold text-gray-800 inline-block border-b-2 border-gray-800 pb-1">Checkout</h2>
        </div>
        <form className="lg:mt-16" onSubmit={submitInfo}>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Shipping info</h2>
            <div className="grid grid-cols-1 gap-8 mt-8">
              <div>
                <input type="text" name="name" value={shippingInfo.name} onChange={(e)=>setShippingInfo({...shippingInfo,name:e.target.value})} placeholder="Name" className="px-2 pb-2 bg-white text-gray-800 w-full text-sm border-b focus:border-blue-600 outline-none" />
              </div>
              <div>
                <input type="text" disabled name="country" value={shippingInfo.country} onChange={(e)=>setShippingInfo({...shippingInfo,country:e.target.value})} placeholder="Country" className="px-2 pb-2 bg-white text-gray-800 w-full text-sm border-b focus:border-blue-600 outline-none" />
              </div>
              <div>
                <input type="text" name="street" value={shippingInfo.street} onChange={(e)=>setShippingInfo({...shippingInfo,street:e.target.value})} placeholder="Street address" className="px-2 pb-2 bg-white text-gray-800 w-full text-sm border-b focus:border-blue-600 outline-none" />
              </div>
              <div>
                <input type="text" name="city" value={shippingInfo.city} onChange={(e)=>setShippingInfo({...shippingInfo,city:e.target.value})} placeholder="City" className="px-2 pb-2 bg-white text-gray-800 w-full text-sm border-b focus:border-blue-600 outline-none" />
              </div>
              <div>
                <input type="text" name="state" value={shippingInfo.state} onChange={(e)=>setShippingInfo({...shippingInfo,state:e.target.value})} placeholder="State" className="px-2 pb-2 bg-white text-gray-800 w-full text-sm border-b focus:border-blue-600 outline-none" />
              </div>
              <div>
                <input type="number" name="postal" value={shippingInfo.postal} onChange={(e)=>setShippingInfo({...shippingInfo,postal:e.target.value})} placeholder="Postal code" className="px-2 pb-2 bg-white text-gray-800 w-full text-sm border-b focus:border-blue-600 outline-none" />
              </div>
              <div>
                <Button type="submit" variant="contained">Proceed</Button>
              </div>
            </div>
          </div>
        </form>
      </div>
      <div className="bg-gray-100 lg:h-screen lg:sticky lg:top-0 lg:max-w-[430px] w-full lg:ml-auto">
        <div className="relative h-full">
          <div className="p-6 overflow-auto max-lg:max-h-[450px] lg:h-[calc(100vh-50px)]">
            <h2 className="text-xl font-bold text-gray-800">Order Summary</h2>
            <div className="space-y-6 mt-8">
              {carts?.map((item)=>{
                return (
                    <div key={item._id} className="flex gap-4">
                <div className="w-[124px] h-[100px] flex items-center justify-center shrink-0 rounded-lg">
                  <img src={item.image} className="w-full object-contain" />
                </div>
                <div className="w-full">
                  <h3 className="text-sm text-gray-800 font-bold">{item.title.slice(0,25)}...</h3>
                  <ul className="text-xs text-gray-800 space-y-1 mt-2">
                    <li className="flex flex-wrap gap-4">brand <span className="ml-auto">{item.brand}</span></li>
                    <li className="flex flex-wrap gap-4">Quantity <span className="ml-auto">{item.quantity}</span></li>
                    <li className="flex flex-wrap gap-4">Total Price <span className="ml-auto">${item.price*item.quantity}</span></li>
                  </ul>
                </div>
              </div>
                )
              })}
            </div>
          </div>
          <div className="lg:absolute lg:left-0 lg:bottom-0 bg-gray-200 w-full p-4">
            <h4 className="flex flex-wrap gap-4 text-sm text-gray-800 font-bold">Subtotal <span className="ml-auto">${subtotal.toFixed(2)}</span></h4>
            <h4 className="flex flex-wrap gap-4 text-sm text-gray-800 font-bold">Shipping <span className="ml-auto">${shippingCharges.toFixed(2)}</span></h4>
            <h4 className="flex flex-wrap gap-4 text-sm text-gray-800 font-bold">Tax <span className="ml-auto">${tax.toFixed(2)}</span></h4>
            <h4 className="flex flex-wrap gap-4 text-sm text-gray-800 font-bold">Total <span className="ml-auto">${totalPrice.toFixed(2)}</span></h4>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        </div>
    </div>
  )
}

export default Confirm_Order
