import { CreditCard } from "@mui/icons-material";
import { CardCvcElement, CardExpiryElement, CardNumberElement, useElements, useStripe } from "@stripe/react-stripe-js";
import EventIcon from '@mui/icons-material/Event';
import KeyIcon from '@mui/icons-material/Key';
import { useEffect, useRef } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "../components/toast/toast";
import { useNavigate } from "react-router-dom";
import { Fetch_Carts } from "../redux/action/cartAction";
import { orderCraete } from "../redux/action/orderAction";
import { setCreateLoading } from "../redux/slice/orderSlice";
const Payment = () => {
    const {user} = useSelector((state)=>state.Auth);
    const navigate = useNavigate()
    useEffect(()=>{
        if(!user){
            navigate("/")
        }
    })
    const {carts} = useSelector((state)=>state.Cart);
    const {createloading} = useSelector((state)=>state.Order);
    const pricess = JSON.parse(localStorage.getItem("price"))
    const shippingaddress = JSON.parse(localStorage.getItem("shippingInfo"))
    const payBtn = useRef(null);
    const stripe = useStripe();
    const elements = useElements();
    const paymentData = {
        amount: Math.round(pricess?.totalPrice*100)
    }
    const dispatch = useDispatch()
    
    useEffect(()=>{
        dispatch(Fetch_Carts())
    },[dispatch])
    const orderr = {
        shippingInfo:{
            address:shippingaddress?.street,
            city:shippingaddress?.city,
            postalCode:shippingaddress?.postal,
            country:shippingaddress?.country,
            state:shippingaddress?.state,
            name:shippingaddress?.name,
        },
        orderItems:carts,
        itemsPrice:pricess?.subtotal,
        taxPrice:pricess?.taxPrice,
        shippingPrice:pricess?.shippingPrice,
        totalPrice:pricess?.totalPrice,
    }

    const cardOptions = {
        style: {
            base: {
                color: "#ffffff",
                fontFamily: "Roboto, sans-serif",
                fontSize: "16px",
                "::placeholder": {
                    color: "white",
                },
            },
            invalid: {
                color: "#fa755a",
                iconColor: "#fa755a",
            },
        },
    };
    const submithandler = async (e)=>{
        e.preventDefault();
        dispatch(setCreateLoading(true))
        payBtn.current.disabled = true;
        try {
            const {data} = await axios.post("http://localhost:4800/payment/payment",paymentData,{
                withCredentials: true,
                headers:{
                    "Content-Type":"application/json"
                }
            });
            if (!stripe || !elements) return;
            toast.success(data.message)
            const client_secret = data.client_secret;

            const result = await stripe.confirmCardPayment(client_secret, {
                payment_method:{
                    card: elements.getElement(CardNumberElement),
                    billing_details:{
                        name:user?.user_name,
                        email:user?.email,
                        address:{
                            line1: shippingaddress.street,
                            city: shippingaddress.city,
                            state: shippingaddress.state,
                            postal_code: shippingaddress.postal,
                            country: shippingaddress.country,
                        }
                    }
                }
            });
            if(result.error){
                toast.error(result.error.message)
                payBtn.current.disabled = false;
                return;
            }else{
                if(result.paymentIntent.status==="succeeded"){
                    orderr.paymentInfo = {
                        id:result.paymentIntent.id,
                        status:result.paymentIntent.status
                    }
                    dispatch(orderCraete(orderr,navigate))

                }else{
                    toast.error("Payment Failed")
                    payBtn.current.disabled = false;
                    return;
                }
            }

        } catch (error) {
            payBtn.current.disabled = false;
            toast.error(error.response?.data?.error || error.message);
        } finally {
            dispatch(setCreateLoading(false));
        }
    }
  return (
    <div className=" bg-[url('https://www.atulhost.com/wp-content/uploads/2020/12/payment-term-discounts.jpg')] bg-cover bg-no-repeat h-screen flex justify-center items-center">
         
        <div className="wrapper w-[350px] rounded-lg sm:w-[500px] backdrop-blur-xl border py-8 px-4">
        <form onSubmit={submithandler} className="form w-full">
        <div className="payment">
          <div className="firstinput border relative p-2 my-4">
            <CreditCard sx={{color:"white"}} className="absolute top-1 left-0" />
            <CardNumberElement options={cardOptions} className="pl-6" />
          </div>
          <div className="firstinput border relative p-2 my-4">
            <EventIcon sx={{color:"white"}} className="absolute top-1 left-0" />
            <CardExpiryElement options={cardOptions} className="pl-6" />
          </div>
          <div className="firstinput border relative p-2 my-4">
            <KeyIcon sx={{color:"white"}} className="absolute top-1 left-0" />
            <CardCvcElement options={cardOptions} className="pl-6" />
          </div>
          <div className="my-4">
            <button ref={payBtn} type="submit" className={ `w-full p-2 bg-green-500 text-white ${payBtn===true ? "cursor-wait":""}`}>
              {createloading ? "Loading..." : `Pay - $${pricess?.totalPrice}`}
            </button>
          </div>
        </div>
      </form>
        </div>
    </div>
  )
}

export default Payment
