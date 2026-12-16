import { CardCvcElement, CardExpiryElement, CardNumberElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "../components/toast/toast";
import { Link, useNavigate } from "react-router-dom";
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
                color: "#26392d",
                fontFamily: "Arial, sans-serif",
                fontSize: "15px",
                "::placeholder": {
                    color: "#a0aea0",
                },
            },
            invalid: {
                color: "#bd6255",
                iconColor: "#bd6255",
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
    <main className="min-h-screen bg-white px-4 pb-20 pt-9 font-sans text-[#26392d] sm:px-6 sm:pt-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6e9477]">Secure checkout</p>
            <h1 className="font-serif text-3xl tracking-tight text-[#1e3526] sm:text-4xl">Payment</h1>
            <p className="mt-2 text-sm text-[#809184]">One final step to complete your order.</p>
          </div>
          <Link to="/confirm" className="inline-flex items-center gap-2 text-sm font-medium text-[#43664b] transition hover:text-[#1f4e32]"><ArrowLeft size={15} /> Back to delivery</Link>
        </div>

        <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#6f8273] sm:gap-3">
          <span className="inline-flex items-center gap-1.5 text-[#316444]"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#e8f2e9]"><Check size={13} /></span> Cart</span>
          <span className="h-px w-6 bg-[#dce7dc] sm:w-10" />
          <span className="inline-flex items-center gap-1.5 text-[#316444]"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#e8f2e9]"><Check size={13} /></span> Delivery</span>
          <span className="h-px w-6 bg-[#dce7dc] sm:w-10" />
          <span className="inline-flex items-center gap-1.5 text-[#244832]"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#254a34] text-white">3</span> Payment</span>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.85fr)]">
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="rounded-2xl border border-[#e8eee7] bg-white p-5 shadow-[0_8px_28px_rgba(29,55,37,0.055)] sm:p-7">
            <div className="flex items-center gap-3 border-b border-[#e9efe8] pb-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef5ed] text-[#326746]"><CreditCard size={19} /></span>
              <div><h2 className="font-serif text-2xl text-[#243a2b]">Card details</h2><p className="mt-0.5 text-xs text-[#8a998c]">Enter your card information below.</p></div>
            </div>
            <form onSubmit={submithandler} className="mt-7">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-[#405846]">Card number</span>
                <span className="flex h-12 items-center gap-3 rounded-xl border border-[#e1e9df] bg-[#fbfcfa] px-4 transition hover:border-[#cbdacb] focus-within:border-[#5e9270] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#e8f2e9]">
                  <CreditCard size={17} className="shrink-0 text-[#83a18a]" /><CardNumberElement options={cardOptions} className="w-full py-3" />
                </span>
              </label>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-[#405846]">Expiry date</span>
                  <span className="flex h-12 items-center rounded-xl border border-[#e1e9df] bg-[#fbfcfa] px-4 transition hover:border-[#cbdacb] focus-within:border-[#5e9270] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#e8f2e9]"><CardExpiryElement options={cardOptions} className="w-full py-3" /></span>
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-[#405846]">Security code</span>
                  <span className="flex h-12 items-center rounded-xl border border-[#e1e9df] bg-[#fbfcfa] px-4 transition hover:border-[#cbdacb] focus-within:border-[#5e9270] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#e8f2e9]"><CardCvcElement options={cardOptions} className="w-full py-3" /></span>
                </label>
              </div>
              <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#e7eee5] bg-[#f8faf7] p-4">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#578464]" />
                <p className="text-xs leading-5 text-[#69806e]">Your card information is handled securely by Stripe. Review your total before placing the order.</p>
              </div>
              <button ref={payBtn} type="submit" className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#254a34] text-sm font-semibold text-white shadow-[0_8px_18px_rgba(37,74,52,0.16)] transition hover:bg-[#193a28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254a34] disabled:cursor-wait disabled:opacity-60">
                {createloading ? "Processing payment..." : "Pay $" + Number(pricess?.totalPrice || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                {!createloading && <ArrowRight size={16} />}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#90a092]"><LockKeyhole size={12} /> Encrypted and secure payment</p>
            </form>
          </motion.section>

          <motion.aside initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.06 }} className="relative flex min-h-[340px] overflow-hidden rounded-2xl border border-[#e8eee7] bg-[#f3f1e9] shadow-[0_8px_28px_rgba(29,55,37,0.055)] md:min-h-[530px]">
            <img src="/images/payment-editorial.png" alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1a3022]/90 via-[#1a3022]/60 to-transparent" />
            <div className="relative mt-auto w-full p-6 text-white sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">Your order total</p>
              <p className="mt-1 font-serif text-4xl tracking-tight">{"$" + Number(pricess?.totalPrice || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              <div className="mt-4 flex items-center gap-2 border-t border-white/25 pt-4 text-xs text-white/85"><ShieldCheck size={16} /> Secure checkout</div>
            </div>
          </motion.aside>
        </div>
      </div>
    </main>
  )
}

export default Payment
