import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import {
  Decrement_Item,
  Fetch_Carts,
  Increment_Item,
  Remove_Cartt,
} from "../redux/action/cartAction";
import Loader from "./Loader";

const money = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const ShoppingCart = () => {
  const { carts = [], cartloading, in_decloading } = useSelector(
    (state) => state.Cart,
  );
  const dispatch = useDispatch();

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

  const savePricing = () => {
    localStorage.setItem(
      "price",
      JSON.stringify({ subtotal, taxPrice, shippingPrice, totalPrice }),
    );
  };

  if (cartloading) {
    return (
      <main className="grid min-h-[70vh] place-items-center bg-white">
        <Loader />
      </main>
    );
  }

  if (!carts.length) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 text-center">
        <img src="/images/cart2.webp" alt="Empty shopping cart" className="w-full max-w-sm object-contain" />
        <h1 className="mt-5 font-serif text-3xl text-[#253a2b]">Your cart is empty</h1>
        <p className="mt-2 max-w-sm text-sm text-[#819085]">Find something you love and it will appear here.</p>
        <Link to="/shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#254a34] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#193a28]">
          Continue shopping <ArrowRight size={16} />
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white px-4 pb-20 pt-9 font-sans text-[#26392d] sm:px-6 sm:pt-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6e9477]">Your selection</p>
            <h1 className="font-serif text-3xl tracking-tight text-[#1e3526] sm:text-4xl">Your Cart <span className="font-sans text-base font-medium text-[#90a394]">({carts.length})</span></h1>
          </div>
        </div>

        <div className="grid items-start gap-4 md:grid-cols-3">
          <div className="space-y-4 md:col-span-2">
            {carts.map((item, index) => (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.2) }}
                className="flex gap-4 rounded-2xl border border-[#e8eee7] bg-white p-4 shadow-[0_8px_28px_rgba(29,55,37,0.055)] sm:gap-5 sm:p-5"
              >
                <Link to={`/detail/${item.productid}`} className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f3f5f1] ring-1 ring-[#e9eee7] sm:h-28 sm:w-28">
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link to={`/detail/${item.productid}`} className="line-clamp-2 text-sm font-semibold leading-5 text-[#263a2c] transition hover:text-[#2b7850] sm:text-base">
                        {item.title}
                      </Link>
                      {item.color && <p className="mt-1.5 text-xs text-[#849487]">Color: <span className="font-medium text-[#536e59]">{item.color}</span></p>}
                      <p className="mt-1.5 text-xs text-[#849487]">Price: <span className="font-medium text-[#536e59]">{money(item.price)}</span></p>
                    </div>
                    <button type="button" disabled={in_decloading} onClick={() => dispatch(Remove_Cartt(item._id))} aria-label={`Remove ${item.title}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#98a69a] transition hover:bg-[#fff1ee] hover:text-[#b95d50] disabled:opacity-40">
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                    <div className="inline-flex h-9 items-center rounded-full border border-[#e0e9de] bg-[#f9fbf8] p-0.5">
                      <button type="button" disabled={in_decloading || Number(item.quantity) <= 1} onClick={() => dispatch(Decrement_Item(item._id))} aria-label={`Decrease ${item.title} quantity`} className="grid h-8 w-8 place-items-center rounded-full text-[#65826c] transition hover:bg-[#eaf2e8] disabled:opacity-35"><Minus size={14} /></button>
                      <span className="min-w-7 text-center text-xs font-semibold text-[#304c38]" aria-live="polite">{item.quantity}</span>
                      <button type="button" disabled={in_decloading} onClick={() => dispatch(Increment_Item(item._id))} aria-label={`Increase ${item.title} quantity`} className="grid h-8 w-8 place-items-center rounded-full text-[#315b3e] transition hover:bg-[#eaf2e8] disabled:opacity-40"><Plus size={14} /></button>
                    </div>
                    <strong className="font-serif text-xl font-normal text-[#23412d] sm:text-2xl">{money(Number(item.price) * Number(item.quantity))}</strong>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <aside className="rounded-2xl border border-[#e8eee7] bg-white p-5 shadow-[0_8px_28px_rgba(29,55,37,0.055)] sm:p-6">
            <h2 className="font-serif text-2xl text-[#243a2b]">Order summary</h2>
            <p className="mt-1 text-xs text-[#8c9b8e]">A clear look before checkout.</p>
            <dl className="mt-7 space-y-4 text-sm">
              <div className="flex items-center justify-between gap-3"><dt className="text-[#758679]">Subtotal</dt><dd className="font-medium text-[#304b37]">{money(subtotal)}</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-[#758679]">Shipping</dt><dd className="font-medium text-[#304b37]">{shippingPrice === 0 ? "Free" : money(shippingPrice)}</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-[#758679]">Tax</dt><dd className="font-medium text-[#304b37]">{money(taxPrice)}</dd></div>
            </dl>
            <div className="my-6 h-px bg-[#e6ede4]" />
            <div className="flex items-end justify-between gap-3"><span className="text-sm font-semibold text-[#3b5541]">Total</span><strong className="font-serif text-2xl font-normal text-[#1f3d29]">{money(totalPrice)}</strong></div>
            <Link to="/confirm" onClick={savePricing} className="mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#254a34] text-sm font-semibold text-white transition hover:bg-[#193a28]">
              Checkout <ArrowRight size={15} />
            </Link>
            <Link to="/shop" className="mt-3 flex h-11 w-full items-center justify-center rounded-xl border border-[#dfe8dd] text-sm font-semibold text-[#365d41] transition hover:bg-[#f4f8f2]">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default ShoppingCart;
