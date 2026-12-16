import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import {
  ArrowRight,
  ChevronDown,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { Delete_Order, Fetch_My_Orders } from "../redux/action/orderAction";
import Loader from "./Loader";
import OrderDetails from "./myorders/OrderDetails";
import OrderTableRow from "./myorders/OrderTableRow";
import ProductPreview from "./myorders/ProductPreview";
import StatusBadge from "./myorders/StatusBadge";
import { date, money, statusLabels } from "./myorders/orderUtils";

const filters = [
  "All",
  "Processing",
  "Packed",
  "Shipped",
  "OutOfDelivery",
  "Delivered",
];

const MyOrders = () => {
  const dispatch = useDispatch();
  const {
    myorders = [],
    orderloading,
    createloading,
  } = useSelector((state) => state.Order);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);
  const [removeOrder, setRemoveOrder] = useState(null);

  useEffect(() => {
    dispatch(Fetch_My_Orders());
  }, [dispatch]);

  const visibleOrders = useMemo(() => {
    const term = query.trim().toLowerCase();
    return [...myorders]
      .filter((order) => filter === "All" || order.orderStatus === filter)
      .filter(
        (order) =>
          !term ||
          order._id?.toLowerCase().includes(term) ||
          order.orderItems?.some((item) =>
            item.title?.toLowerCase().includes(term),
          ),
      )
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [myorders, query, filter]);

  const confirmRemove = () => {
    if (!removeOrder || createloading) return;
    dispatch(Delete_Order(removeOrder._id));
    setRemoveOrder(null);
  };

  return (
    <main className="min-h-screen bg-[#ffffff] px-4 pb-20 pt-10 text-[#26362b] sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.23em] text-[#6b8a70]">
              Your account / Orders
            </p>
            <h1 className="font-serif text-4xl tracking-[-0.04em] text-[#1c3022] sm:text-5xl">
              Your orders<span className="text-[#8fb39b]">.</span>
            </h1>
            <p className="mt-3 text-sm text-[#7a897c]">
              Track deliveries and revisit everything you have ordered.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#dbe5da] bg-white px-5 py-3 text-xs font-semibold text-[#31553a] transition hover:border-[#7ca78a] hover:bg-[#f1f7f1]"
          >
            Continue shopping <ArrowRight size={15} />
          </Link>
        </div>

        <section className="overflow-hidden rounded-[26px] border border-[#e5ebe3] bg-white shadow-[0_18px_65px_rgba(30,55,37,0.045)]">
          <div className="border-b border-[#edf1ea] px-5 py-6 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-[#263b2b]">
                  Order history{" "}
                  <span className="ml-1 text-sm font-normal text-[#94a297]">
                    ({myorders.length})
                  </span>
                </h2>
                <p className="mt-1 text-xs text-[#91a094]">
                  Your purchases, all in one place
                </p>
              </div>
              <label className="relative w-full sm:w-72">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#99a99b]"
                />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search order or product"
                  aria-label="Search orders"
                  className="h-11 w-full rounded-xl border border-[#e3eae1] bg-[#fafcf9] pl-11 pr-4 text-sm text-[#263b2b] outline-none transition placeholder:text-[#a2aea4] focus:border-[#91b29a] focus:ring-4 focus:ring-[#daeade]/50"
                />
              </label>
            </div>
            <div
              className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1"
              role="group"
              aria-label="Filter orders by status"
            >
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${filter === item ? "bg-[#254a34] text-white shadow-[0_5px_14px_rgba(35,77,49,0.15)]" : "bg-[#f3f6f1] text-[#788a7b] hover:bg-[#e8efe6] hover:text-[#31543b]"}`}
                >
                  {statusLabels[item] || item}
                </button>
              ))}
            </div>
          </div>

          {orderloading && !myorders.length ? (
            <div className="flex min-h-72 items-center justify-center">
              <Loader />
            </div>
          ) : !visibleOrders.length ? (
            <div className="flex min-h-80 flex-col items-center justify-center px-6 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#eef4ed] text-[#6b9472]">
                <ShoppingBag size={29} strokeWidth={1.4} />
              </span>
              <h3 className="mt-5 font-serif text-2xl text-[#273b2c]">
                {myorders.length ? "No matching orders" : "No orders yet"}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#879689]">
                {myorders.length
                  ? "Try another search or status filter."
                  : "When you place an order, it will appear here."}
              </p>
              {!myorders.length && (
                <Link
                  to="/shop"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#254a34] px-5 py-3 text-xs font-semibold text-white"
                >
                  Explore the shop <ArrowRight size={15} />
                </Link>
              )}
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[1100px] table-fixed text-left">
                  <thead className="bg-[#fafbf9] text-[10px] font-bold uppercase tracking-[0.15em] text-[#92a094]">
                    <tr>
                      <th className="w-[13%] px-6 py-4">Order</th>
                      <th className="w-[26%] px-4 py-4">Products</th>
                      <th className="w-[15%] px-4 py-4">Payment</th>
                      <th className="w-[17%] px-4 py-4">Delivery</th>
                      <th className="w-[11%] px-4 py-4">Total</th>
                      <th className="w-[12%] px-4 py-4">Status</th>
                      <th className="w-[6%] px-4 py-4 text-right">More</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef2ec]">
                    {visibleOrders.map((order) => (
                      <OrderTableRow
                        key={order._id}
                        order={order}
                        expanded={expandedId === order._id}
                        onToggle={() =>
                          setExpandedId(
                            expandedId === order._id ? null : order._id,
                          )
                        }
                        onRemove={() => setRemoveOrder(order)}
                        disabled={createloading}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="divide-y divide-[#edf1ea] lg:hidden">
                {visibleOrders.map((order) => (
                  <div key={order._id} className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#31533b]">
                          #{order._id?.slice(-8).toUpperCase()}
                        </p>
                        <p className="mt-1 text-xs text-[#95a196]">
                          {date(order.createdAt)}
                        </p>
                      </div>
                      <StatusBadge status={order.orderStatus} />
                    </div>
                    <div className="my-5">
                      <ProductPreview items={order.orderItems} />
                    </div>
                    <div className="flex items-center justify-between border-t border-[#eff2ec] pt-4">
                      <div>
                        <p className="text-[11px] text-[#91a094]">
                          Order total
                        </p>
                        <p className="mt-0.5 font-serif text-2xl text-[#294632]">
                          {money(order.totalPrice)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(
                            expandedId === order._id ? null : order._id,
                          )
                        }
                        aria-expanded={expandedId === order._id}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2e6744]"
                      >
                        Details{" "}
                        <ChevronDown
                          size={15}
                          className={`transition-transform ${expandedId === order._id ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                    {expandedId === order._id && (
                      <div className="mt-5">
                        <OrderDetails order={order} />
                        <button
                          type="button"
                          disabled={createloading}
                          onClick={() => setRemoveOrder(order)}
                          className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#ae6b62] disabled:opacity-50"
                        >
                          <Trash2 size={15} /> Remove from history
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="border-t border-[#edf1ea] px-6 py-4 text-xs text-[#93a195]">
                Showing {visibleOrders.length} of {myorders.length} orders
              </div>
            </>
          )}
        </section>
      </div>

      <AnimatePresence>
        {removeOrder && (
          <Dialog
            static
            open={Boolean(removeOrder)}
            onClose={() => setRemoveOrder(null)}
            className="relative z-[80]"
          >
            <motion.div
              className="fixed inset-0 bg-[#14241a]/45 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <div className="fixed inset-0 flex items-center justify-center p-4">
              <DialogPanel
                as={motion.div}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                className="w-full max-w-md rounded-[26px] bg-white p-7 shadow-[0_30px_90px_rgba(10,25,15,0.2)]"
              >
                <button
                  type="button"
                  onClick={() => setRemoveOrder(null)}
                  aria-label="Close dialog"
                  className="float-right rounded-full p-1.5 text-[#87958a] hover:bg-[#f0f3ef]"
                >
                  <X size={18} />
                </button>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#faf0ec] text-[#b96c5e]">
                  <Trash2 size={21} />
                </span>
                <DialogTitle className="mt-5 font-serif text-2xl text-[#253a2a]">
                  Remove this order?
                </DialogTitle>
                <p className="mt-2 text-sm leading-6 text-[#7f8d80]">
                  It will disappear from your order history.
                </p>
                <div className="mt-7 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setRemoveOrder(null)}
                    className="flex-1 rounded-full border border-[#e2e9e0] px-4 py-3 text-sm font-semibold text-[#526454]"
                  >
                    Keep order
                  </button>
                  <button
                    type="button"
                    disabled={createloading}
                    onClick={confirmRemove}
                    className="flex-1 rounded-full bg-[#a65349] px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    Remove
                  </button>
                </div>
              </DialogPanel>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
    </main>
  );
};

export default MyOrders;
