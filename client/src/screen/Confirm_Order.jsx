import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, LockKeyhole, MapPin, PackageCheck, Truck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Fetch_Carts } from "../redux/action/cartAction";
import { toast } from "../components/toast/toast";

const money = (value) =>
  "$" + Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const addressFields = [
  { name: "name", label: "Full name", placeholder: "Name on the delivery", autoComplete: "name" },
  { name: "street", label: "Street address", placeholder: "House number and street", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", placeholder: "Your city", autoComplete: "address-level2" },
  { name: "state", label: "State / province", placeholder: "Your province", autoComplete: "address-level1" },
  { name: "postal", label: "Postal code", placeholder: "Postal code", autoComplete: "postal-code", inputMode: "numeric" },
];

const Confirm_Order = () => {
  const { carts = [] } = useSelector((state) => state.Cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [shippingInfo, setShippingInfo] = useState({
    name: "",
    country: "PK",
    street: "",
    city: "",
    state: "",
    postal: "",
  });

  useEffect(() => {
    dispatch(Fetch_Carts());
  }, [dispatch]);

  const subtotal = carts.reduce(
    (total, item) => total + Number(item.price || 0) * Number(item.quantity || 0),
    0,
  );
  const taxPrice = Math.ceil(subtotal / 100) * 15;
  const shippingPrice = subtotal > 1000 ? 0 : 10;
  const totalPrice = subtotal + taxPrice + shippingPrice;

  const submitInfo = (event) => {
    event.preventDefault();
    if (Object.values(shippingInfo).some((value) => !String(value).trim())) {
      toast.error("Please fill all fields");
      return;
    }
    localStorage.setItem("shippingInfo", JSON.stringify(shippingInfo));
    localStorage.setItem("price", JSON.stringify({ subtotal, taxPrice, shippingPrice, totalPrice }));
    navigate("/payment");
  };

  return (
    <main className="min-h-screen bg-white px-4 pb-20 pt-9 font-sans text-[#26392d] sm:px-6 sm:pt-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6e9477]">Secure checkout</p>
            <h1 className="font-serif text-3xl tracking-tight text-[#1e3526] sm:text-4xl">Confirm your order</h1>
            <p className="mt-2 text-sm text-[#809184]">A few delivery details, then you are ready to pay.</p>
          </div>
          <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-[#43664b] transition hover:text-[#1f4e32]">
            <ArrowLeft size={15} /> Back to cart
          </Link>
        </div>

        <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#6f8273] sm:gap-3">
          <span className="inline-flex items-center gap-1.5 text-[#316444]"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#e8f2e9]"><Check size={13} /></span> Cart</span>
          <span className="h-px w-6 bg-[#dce7dc] sm:w-10" />
          <span className="inline-flex items-center gap-1.5 text-[#244832]"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#254a34] text-white">2</span> Delivery</span>
          <span className="h-px w-6 bg-[#dce7dc] sm:w-10" />
          <span className="inline-flex items-center gap-1.5"><span className="grid h-6 w-6 place-items-center rounded-full border border-[#dce7dc]">3</span> Payment</span>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,1fr)]">
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="rounded-2xl border border-[#e8eee7] bg-white p-5 shadow-[0_8px_28px_rgba(29,55,37,0.055)] sm:p-7">
            <div className="flex items-center gap-3 border-b border-[#e9efe8] pb-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef5ed] text-[#326746]"><MapPin size={18} /></span>
              <div>
                <h2 className="font-serif text-2xl text-[#243a2b]">Delivery details</h2>
                <p className="mt-0.5 text-xs text-[#8a998c]">Where should we send your order?</p>
              </div>
            </div>

            <form onSubmit={submitInfo} className="mt-6">
              <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                {addressFields.map(({ name, label, placeholder, autoComplete, wide, inputMode }) => (
                  <label key={name} className={wide ? "block sm:col-span-2" : "block"}>
                    <span className="mb-2 block text-xs font-semibold text-[#405846]">{label}</span>
                    <input
                      type="text"
                      name={name}
                      autoComplete={autoComplete}
                      inputMode={inputMode}
                      value={shippingInfo[name]}
                      onChange={(event) => setShippingInfo((current) => ({ ...current, [name]: event.target.value }))}
                      placeholder={placeholder}
                      className="h-12 w-full rounded-xl border border-[#e1e9df] bg-[#fbfcfa] px-4 text-sm text-[#26392d] outline-none transition placeholder:text-[#a0aea0] hover:border-[#cbdacb] focus:border-[#5e9270] focus:bg-white focus:ring-4 focus:ring-[#e8f2e9]"
                    />
                  </label>
                ))}
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-[#405846]">Country</span>
                  <span className="flex h-12 items-center justify-between rounded-xl border border-[#e1e9df] bg-[#f5f8f3] px-4 text-sm text-[#4d6653]">
                    Pakistan <span className="text-xs font-semibold text-[#8aa18c]">PK</span>
                  </span>
                </label>
              </div>

              <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#e7eee5] bg-[#f8faf7] p-4">
                <Truck size={18} className="mt-0.5 shrink-0 text-[#578464]" />
                <p className="text-xs leading-5 text-[#69806e]">Your delivery address will be used to fulfil this order. You can review payment details in the next step.</p>
              </div>
              <button type="submit" disabled={!carts.length} className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#254a34] text-sm font-semibold text-white shadow-[0_8px_18px_rgba(37,74,52,0.16)] transition hover:bg-[#193a28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254a34] disabled:cursor-not-allowed disabled:opacity-50">
                Continue to payment <ArrowRight size={16} />
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#90a092]"><LockKeyhole size={12} /> Your checkout is secure</p>
            </form>
          </motion.section>

          <motion.aside initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.06 }} className="rounded-2xl border border-[#e8eee7] bg-white p-5 shadow-[0_8px_28px_rgba(29,55,37,0.055)] sm:p-6 lg:sticky lg:top-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl text-[#243a2b]">Order summary</h2>
                <p className="mt-1 text-xs text-[#8c9b8e]">Review your selection before payment.</p>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#eef5ed] text-[#326746]"><PackageCheck size={17} /></span>
            </div>

            <div className="mt-5 max-h-80 divide-y divide-[#edf1ea] overflow-y-auto pr-1">
              {carts.length ? carts.map((item) => (
                <div key={item._id} className="flex gap-3 py-3 first:pt-0">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f3f5f1] ring-1 ring-[#e9eee7]">
                    <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-1">
                    <p className="line-clamp-2 text-sm font-semibold leading-5 text-[#304533]">{item.title}</p>
                    <p className="text-xs text-[#88988b]">Qty {item.quantity}{item.color ? " · " + item.color : ""}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[#304b37]">{money(Number(item.price) * Number(item.quantity))}</span>
                </div>
              )) : <p className="py-5 text-sm text-[#8c9b8e]">Your cart is empty.</p>}
            </div>

            <dl className="mt-3 space-y-3 border-t border-[#e9efe8] pt-5 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-[#758679]">Subtotal</dt><dd className="font-medium text-[#304b37]">{money(subtotal)}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-[#758679]">Shipping</dt><dd className="font-medium text-[#304b37]">{shippingPrice === 0 ? "Free" : money(shippingPrice)}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-[#758679]">Tax</dt><dd className="font-medium text-[#304b37]">{money(taxPrice)}</dd></div>
            </dl>
            <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#e9efe8] pt-5">
              <span className="text-sm font-semibold text-[#3b5541]">Total</span>
              <strong className="font-serif text-2xl font-normal text-[#1f3d29]">{money(totalPrice)}</strong>
            </div>
            <p className="mt-4 rounded-xl bg-[#f5f9f4] px-3 py-2.5 text-center text-xs text-[#68816d]">{shippingPrice === 0 ? "Your order qualifies for free shipping" : "Free shipping on orders over $1,000"}</p>
          </motion.aside>
        </div>
      </div>
    </main>
  );
};

export default Confirm_Order;
