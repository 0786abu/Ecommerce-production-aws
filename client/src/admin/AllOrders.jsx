import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, Eye, PackageCheck, ShoppingBag, Trash2 } from 'lucide-react';
import { Delete_Admin_Order, Fetch_All_Orders } from '../redux/action/orderAction';
import AdminLayout from './AdminLayout';
import { dateLabel, DeleteDialog, EmptyState, money, panelClass, SearchField, StatusPill } from './adminUi';

const statusTone = (status) => status === 'Delivered' ? 'green' : status === 'Shipped' ? 'amber' : 'gray';

const AllOrders = () => {
  const dispatch = useDispatch();
  const { orders = [], orderloading, createloading } = useSelector((state) => state.Order);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [deleteItem, setDeleteItem] = useState(null);
  useEffect(() => { dispatch(Fetch_All_Orders()); }, [dispatch]);
  const filtered = useMemo(() => orders.filter((order) => (status === 'All statuses' || order.orderStatus === status) && `${order._id} ${order.shippingInfo?.name} ${order.orderItems?.map((item) => item.title).join(' ')}`.toLowerCase().includes(query.toLowerCase())), [orders, query, status]);
  const remove = async () => { await dispatch(Delete_Admin_Order(deleteItem._id)); setDeleteItem(null); };

  return <AdminLayout title="Orders" subtitle="Track purchases, fulfillment and payment status.">
    <div className="mb-5 grid gap-3 sm:grid-cols-3">{[{ label: 'Total orders', value: orders.length, icon: ShoppingBag }, { label: 'Processing', value: orders.filter((item) => item.orderStatus === 'Processing').length, icon: Clock3 }, { label: 'Delivered', value: orders.filter((item) => item.orderStatus === 'Delivered').length, icon: PackageCheck }].map(({ label, value, icon: Icon }) => <div key={label} className={`${panelClass} flex items-center gap-4 p-4`}><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5ee] text-[#17885a]"><Icon size={20} /></span><div><p className="text-xs text-[#8b998d]">{label}</p><strong className="text-xl font-bold text-[#2d4233]">{value}</strong></div></div>)}</div>
    <section className={panelClass}><div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eef1ed] p-5"><div><h2 className="text-base font-semibold text-[#2b392e]">All orders <span className="text-sm font-normal text-[#9da99e]">({filtered.length})</span></h2><p className="mt-1 text-xs text-[#9ba79d]">Review orders and update their fulfillment status</p></div><div className="flex w-full flex-wrap gap-2 sm:w-auto"><div className="min-w-[210px] flex-1"><SearchField value={query} onChange={setQuery} placeholder="Search orders" /></div><select aria-label="Filter status" value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-[#e2e9e3] bg-white px-3 py-2.5 text-xs text-[#59705f] outline-none"><option>All statuses</option><option>Processing</option><option>Shipped</option><option>Delivered</option></select></div></div>
      {orderloading && !orders.length ? <div className="p-10 text-center text-sm text-[#8b9a8e]">Loading orders...</div> : !filtered.length ? <EmptyState title="No orders found" description="There are no orders matching the selected filters." /> : <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left"><thead className="bg-[#f8faf8] text-[11px] uppercase tracking-[0.1em] text-[#9aa89d]"><tr>{['Order', 'Customer & items', 'Date', 'Total', 'Payment', 'Status', 'Actions'].map((head) => <th key={head} className="px-5 py-3.5 font-semibold">{head}</th>)}</tr></thead><tbody className="divide-y divide-[#f0f3ef]">{filtered.map((order) => <tr key={order._id} className="hover:bg-[#fbfdfb]"><td className="px-5 py-4 text-xs font-semibold text-[#248352]">#{order._id?.slice(-8).toUpperCase()}</td><td className="px-5 py-4"><div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#f2f6f2]">{order.orderItems?.[0]?.image ? <img src={order.orderItems[0].image} alt="" loading="lazy" className="h-full w-full object-contain" /> : <ShoppingBag size={18} className="text-[#84a58b]" />}</span><div><p className="max-w-[190px] truncate text-sm font-semibold text-[#304334]">{order.shippingInfo?.name || 'Customer'}</p><p className="max-w-[190px] truncate text-xs text-[#9ba89d]">{order.orderItems?.length || 0} item(s) · {order.orderItems?.[0]?.title}</p></div></div></td><td className="px-5 py-4 text-xs text-[#7b8b7e]">{dateLabel(order.createdAt)}</td><td className="px-5 py-4 text-sm font-semibold text-[#324b39]">{money(order.totalPrice)}</td><td className="px-5 py-4"><StatusPill tone={order.paymentInfo?.status === 'succeeded' || order.paymentInfo?.status === 'Paid' ? 'green' : 'gray'}>{order.paymentInfo?.status || 'Pending'}</StatusPill></td><td className="px-5 py-4"><StatusPill tone={statusTone(order.orderStatus)}>{order.orderStatus}</StatusPill></td><td className="px-5 py-4"><div className="flex gap-1"><Link to={`/admin/dashboard/orderdetail/${order._id}`} aria-label={`View order ${order._id}`} title="View / edit order" className="rounded-lg p-2 text-[#748e78] hover:bg-[#eaf5ee] hover:text-[#138859]"><Eye size={17} /></Link><button type="button" onClick={() => setDeleteItem(order)} aria-label={`Delete order ${order._id}`} title="Delete order" className="rounded-lg p-2 text-[#b48c87] hover:bg-[#fff1ef] hover:text-[#b8554e]"><Trash2 size={17} /></button></div></td></tr>)}</tbody></table></div>}
      <div className="flex justify-between border-t border-[#eef1ed] px-5 py-4 text-xs text-[#9ca89e]"><span>Showing {filtered.length} of {orders.length} orders</span><ArrowUpRight size={16} /></div>
    </section>
    <DeleteDialog item={deleteItem ? `order #${deleteItem._id?.slice(-8).toUpperCase()}` : null} label="order" busy={createloading} onCancel={() => setDeleteItem(null)} onConfirm={remove} />
  </AdminLayout>;
};

export default AllOrders;
