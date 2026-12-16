/* eslint-disable react/prop-types */
import { ChevronDown, Trash2 } from "lucide-react";
import ProductPreview from "./ProductPreview";
import OrderDetails from "./OrderDetails";
import StatusBadge from "./StatusBadge";
import { date, money } from "./orderUtils";

const OrderTableRow = ({ order, expanded, onToggle, onRemove, disabled }) => (
  <>
    <tr className="align-middle transition-colors hover:bg-[#fbfcfa]">
      <td className="px-6 py-5"><p className="text-xs font-bold text-[#32553c]">#{order._id?.slice(-8).toUpperCase()}</p><p className="mt-1.5 text-[11px] text-[#9aa69b]">{date(order.createdAt)}</p></td>
      <td className="px-4 py-5"><ProductPreview items={order.orderItems} /></td>
      <td className="px-4 py-5"><span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${["paid", "succeeded"].includes(order.paymentInfo?.status?.toLowerCase()) ? "bg-[#eaf5ed] text-[#3b8254]" : "bg-[#f5f2e9] text-[#90784d]"}`}>{order.paymentInfo?.status || "Pending"}</span><p className="mt-2 max-w-[130px] truncate text-[11px] text-[#a0aa9f]" title={order.paymentInfo?.id}>{order.paymentInfo?.id || "—"}</p></td>
      <td className="px-4 py-5"><p className="truncate text-sm font-medium text-[#34483a]">{order.shippingInfo?.city || "—"}</p><p className="mt-1 max-w-[160px] truncate text-xs text-[#95a296]" title={order.shippingInfo?.address}>{order.shippingInfo?.address || "Address unavailable"}</p></td>
      <td className="px-4 py-5"><p className="font-serif text-lg text-[#25412e]">{money(order.totalPrice)}</p></td>
      <td className="px-4 py-5"><StatusBadge status={order.orderStatus} /></td>
      <td className="px-4 py-5"><div className="flex justify-end gap-1"><button type="button" onClick={onToggle} aria-label={`${expanded ? "Hide" : "View"} order details`} aria-expanded={expanded} className="grid h-9 w-9 place-items-center rounded-lg text-[#58715d] transition hover:bg-[#eaf2e9]"><ChevronDown size={17} className={`transition-transform ${expanded ? "rotate-180" : ""}`} /></button><button type="button" onClick={onRemove} disabled={disabled} aria-label="Remove order from history" className="grid h-9 w-9 place-items-center rounded-lg text-[#b37e75] transition hover:bg-[#fbefec] disabled:opacity-50"><Trash2 size={16} /></button></div></td>
    </tr>
    {expanded && <tr><td colSpan={7} className="px-6 pb-5"><OrderDetails order={order} /></td></tr>}
  </>
);

export default OrderTableRow;
