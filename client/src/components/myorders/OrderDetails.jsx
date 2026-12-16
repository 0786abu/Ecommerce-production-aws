/* eslint-disable react/prop-types */
import ProductImage from "./ProductImage";
import { money } from "./orderUtils";

const OrderDetails = ({ order }) => (
  <div className="grid gap-8 rounded-2xl bg-[#f7f9f5] p-5 sm:p-6 xl:grid-cols-[1.4fr_1fr]">
    <div>
      <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#617364]">Items in this order</h3>
      <div className="space-y-3">
        {(order.orderItems || []).map((item, index) => (
          <div key={`${item.productid || item.title}-${index}`} className="flex items-center gap-3 rounded-xl bg-white p-2.5 ring-1 ring-[#e8ede6]">
            <ProductImage image={item.image} title={item.title} className="h-16 w-16" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#2b3d30]">{item.title}</p>
              <p className="mt-1 text-xs text-[#829184]">{item.color ? `${item.color} · ` : ""}Qty {item.quantity}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-[#2e4835]">{money(item.price)}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="space-y-5">
      <div>
        <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#617364]">Delivery address</h3>
        <p className="text-sm font-medium text-[#2d4032]">{order.shippingInfo?.name || "Recipient"}</p>
        <p className="mt-1 text-sm leading-6 text-[#718074]">{[order.shippingInfo?.address, order.shippingInfo?.city, order.shippingInfo?.state, order.shippingInfo?.postalCode, order.shippingInfo?.country].filter(Boolean).join(", ") || "Address unavailable"}</p>
      </div>
      <div>
        <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#617364]">Payment reference</h3>
        <p className="break-all text-xs text-[#718074]">{order.paymentInfo?.id || "Unavailable"}</p>
      </div>
      <div className="border-t border-[#e1e8df] pt-4 text-sm">
        <div className="flex justify-between py-1 text-[#778779]"><span>Subtotal</span><span>{money(order.itemsPrice)}</span></div>
        <div className="flex justify-between py-1 text-[#778779]"><span>Tax</span><span>{money(order.taxPrice)}</span></div>
        <div className="flex justify-between py-1 text-[#778779]"><span>Shipping</span><span>{money(Number(order.shippingPrice) === 0.01 ? 0 : order.shippingPrice)}</span></div>
        <div className="mt-2 flex justify-between border-t border-[#e1e8df] pt-3 font-semibold text-[#263d2d]"><span>Total paid</span><span>{money(order.totalPrice)}</span></div>
      </div>
    </div>
  </div>
);

export default OrderDetails;
