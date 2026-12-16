/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, CircleDollarSign, MapPin, Package, Save, Truck } from 'lucide-react';
import { Fetch_Order, Update_Order } from '../redux/action/orderAction';
import AdminLayout from './AdminLayout';
import { dateLabel, fieldClass, money, panelClass, primaryButton, secondaryButton, StatusPill } from './adminUi';

const steps = ['Processing', 'Shipped', 'Delivered'];
const Info = ({ label, value }) => <div className="flex items-start justify-between gap-4 border-b border-[#eef2ed] py-3 text-sm last:border-0"><span className="text-[#9aa69c]">{label}</span><span className="max-w-[60%] break-words text-right font-medium text-[#435748]">{value || '—'}</span></div>;

const OrderDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { order, orderloading, createloading } = useSelector((state) => state.Order);
  const [draftStatus, setDraftStatus] = useState('');
  useEffect(() => { dispatch(Fetch_Order(id)); }, [dispatch, id]);
  useEffect(() => { if (order?._id === id) setDraftStatus(order.orderStatus); }, [order, id]);
  const active = order?._id === id ? order : null;
  const submit = (event) => { event.preventDefault(); if (draftStatus && draftStatus !== active?.orderStatus) dispatch(Update_Order(id, { orderStatus: draftStatus })); };

  return <AdminLayout title="Order details" subtitle={active ? `Order #${active._id?.slice(-8).toUpperCase()} · Placed ${dateLabel(active.createdAt)}` : 'Review and update this order.'} actions={<Link to="/admin/dashboard/allorders" className={secondaryButton}><ArrowLeft size={16} /> All orders</Link>}>
    {orderloading && !active ? <div className="rounded-2xl bg-white p-12 text-center text-sm text-[#8d9b90]">Loading order...</div> : !active ? <div className="rounded-2xl bg-white p-12 text-center text-sm text-[#8d9b90]">Order not found.</div> : <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-[#e9f5ec] p-5"><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#11885a]"><Package size={23} /></span><div><p className="text-xs text-[#78937e]">Order status</p><strong className="text-lg font-semibold text-[#245236]">{active.orderStatus}</strong></div></div><StatusPill tone={active.orderStatus === 'Delivered' ? 'green' : 'amber'}>{active.orderStatus}</StatusPill></div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(290px,0.8fr)]">
        <div className="space-y-5">
          <section className={`${panelClass} p-5 sm:p-7`}><div className="mb-6 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eaf5ed] text-[#16885a]"><Truck size={18} /></span><div><h2 className="text-base font-semibold text-[#2d4032]">Fulfillment progress</h2><p className="text-xs text-[#9da99f]">Current status of this order</p></div></div><div className="grid grid-cols-3 gap-1">{steps.map((step, index) => { const done = steps.indexOf(active.orderStatus) >= index; return <div key={step} className="min-w-0"><div className={`mb-3 flex h-1.5 rounded-full ${done ? 'bg-[#15935e]' : 'bg-[#e6ede6]'}`} /><div className="flex items-center gap-1.5"><span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${done ? 'bg-[#15935e] text-white' : 'bg-[#edf1ed] text-[#9bab9d]'}`}>{done ? <Check size={13} /> : index + 1}</span><span className={`truncate text-[11px] font-medium ${done ? 'text-[#256446]' : 'text-[#a3afa5]'}`}>{step}</span></div></div>; })}</div></section>
          <section className={panelClass}><div className="border-b border-[#eff2ee] p-5 sm:px-7"><h2 className="text-base font-semibold text-[#2d4032]">Order items</h2><p className="mt-1 text-xs text-[#9da99f]">{active.orderItems?.length || 0} item(s) in this order</p></div><div className="divide-y divide-[#f0f3ef]">{active.orderItems?.map((item, index) => <div key={item._id || index} className="flex items-center gap-4 p-5 sm:px-7"><span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#f3f7f3]">{item.image ? <img src={item.image} alt="" className="h-full w-full object-contain" /> : <Package size={23} className="text-[#8ca695]" />}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-[#2d4333]">{item.title}</p><p className="mt-1 text-xs text-[#94a196]">{item.color || 'Standard'} · Qty {item.quantity}</p></div><strong className="shrink-0 text-sm text-[#334b39]">{money(item.price * item.quantity)}</strong></div>)}</div></section>
          <section className={`${panelClass} p-5 sm:p-7`}><div className="mb-3 flex items-center gap-2"><MapPin size={18} className="text-[#16885a]" /><h2 className="text-base font-semibold text-[#2d4032]">Shipping details</h2></div><div className="grid gap-x-8 sm:grid-cols-2"><Info label="Recipient" value={active.shippingInfo?.name} /><Info label="Address" value={active.shippingInfo?.address} /><Info label="City" value={active.shippingInfo?.city} /><Info label="State" value={active.shippingInfo?.state} /><Info label="Postal code" value={active.shippingInfo?.postalCode} /><Info label="Country" value={active.shippingInfo?.country} /></div></section>
        </div>
        <div className="space-y-5">
          <section className={`${panelClass} p-5 sm:p-7`}><div className="mb-3 flex items-center gap-2"><CircleDollarSign size={18} className="text-[#16885a]" /><h2 className="text-base font-semibold text-[#2d4032]">Payment summary</h2></div><Info label="Items" value={money(active.itemsPrice)} /><Info label="Tax" value={money(active.taxPrice)} /><Info label="Shipping" value={money(active.shippingPrice)} /><div className="mt-4 flex items-center justify-between rounded-xl bg-[#eaf5ed] p-4"><span className="text-sm font-semibold text-[#356246]">Total</span><strong className="text-xl text-[#245438]">{money(active.totalPrice)}</strong></div><div className="mt-4"><Info label="Payment status" value={active.paymentInfo?.status} /><Info label="Payment ID" value={active.paymentInfo?.id} /><Info label="Removed by user" value={active.deletedby?.user ? 'Yes' : 'No'} /></div></section>
          <section className={`${panelClass} p-5 sm:p-7`}><h2 className="text-base font-semibold text-[#2d4032]">Update order</h2><p className="mt-1 text-xs leading-5 text-[#9aa79d]">Move the order through the fulfillment stages.</p>{active.orderStatus === 'Delivered' ? <div className="mt-5 rounded-xl bg-[#eaf6ed] p-4 text-sm font-medium text-[#2b7b4b]">This order has been delivered.</div> : <form onSubmit={submit} className="mt-5 space-y-4"><label className="block text-xs font-semibold text-[#647568]">Order status<select value={draftStatus} onChange={(event) => setDraftStatus(event.target.value)} className={`${fieldClass} mt-2`}>{steps.map((step) => <option key={step} value={step}>{step}</option>)}</select></label><button type="submit" disabled={createloading || !draftStatus || draftStatus === active.orderStatus} className={`${primaryButton} w-full`}><Save size={16} />{createloading ? 'Updating...' : 'Save status'}</button></form>}</section>
        </div>
      </div>
    </>}
  </AdminLayout>;
};

export default OrderDetail;
