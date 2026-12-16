/* eslint-disable react/prop-types */
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Box, CalendarDays, CircleDollarSign, PackageCheck, ShoppingBag, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { money, panelClass, StatusPill } from './adminUi';

// The overview intentionally uses presentation data. Management pages use live store data.
const chartData = [
  { month: 'Jan', sales: 18 }, { month: 'Feb', sales: 27 }, { month: 'Mar', sales: 32 },
  { month: 'Apr', sales: 20 }, { month: 'May', sales: 26 }, { month: 'Jun', sales: 11 },
  { month: 'Jul', sales: 20 }, { month: 'Aug', sales: 36 }, { month: 'Sep', sales: 25 },
  { month: 'Oct', sales: 31 }, { month: 'Nov', sales: 14 }, { month: 'Dec', sales: 24 },
];
const recent = [
  { id: '#OR-1028', product: 'Wireless Headphones', date: '12 Jun 2026', amount: 249, status: 'Delivered' },
  { id: '#OR-1027', product: 'Smart Watch Series X', date: '11 Jun 2026', amount: 399, status: 'Shipped' },
  { id: '#OR-1026', product: 'Studio Speaker', date: '09 Jun 2026', amount: 185, status: 'Processing' },
];
const metrics = [
  { title: 'Total revenue', value: '$35,340.89', change: '+12.8%', icon: CircleDollarSign, positive: true },
  { title: 'Orders placed', value: '1,248', change: '+8.2%', icon: ShoppingBag, positive: true },
  { title: 'Active products', value: '384', change: '+4.5%', icon: Box, positive: true },
  { title: 'Customers', value: '2,684', change: '-1.2%', icon: Users, positive: false },
];

const MetricCard = ({ title, value, change, icon: Icon, positive }) => <article className={`${panelClass} min-w-0 p-5`}><div className="flex items-center justify-between gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#edf7f1] text-[#148357]"><Icon size={18} /></span><span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-semibold ${positive ? 'bg-[#e7f6ec] text-[#158c58]' : 'bg-[#fff0ef] text-[#c5655d]'}`}>{positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{change}</span></div><p className="mt-5 text-xs text-[#8a998d]">{title}</p><strong className="mt-1 block text-[25px] font-bold tracking-[-0.045em] text-[#1c2820]">{value}</strong><p className="mt-1 text-[11px] text-[#a4afa6]">vs. previous month</p></article>;

const Dashboard = () => (
  <AdminLayout title="Welcome back, Admin" subtitle="Monitor and manage your store from one place." actions={<span className="inline-flex items-center gap-2 rounded-xl border border-[#e8eee8] bg-white px-4 py-2.5 text-xs font-medium text-[#667569]"><CalendarDays size={16} /> Overview · 2026</span>}>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map((item) => <MetricCard key={item.title} {...item} />)}</div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.75fr)_minmax(290px,0.85fr)]">
      <section className={`${panelClass} min-w-0 p-5 sm:p-6`}>
        <div className="mb-7 flex flex-wrap items-start justify-between gap-3"><div><p className="text-base font-semibold text-[#26352b]">Sales overview</p><p className="mt-1 text-xs text-[#9ba89d]">Monthly revenue at a glance</p></div><span className="rounded-xl bg-[#f3f7f3] px-3 py-2 text-xs font-medium text-[#587260]">This year</span></div>
        <div className="h-[310px] w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} barSize={24} margin={{ top: 8, right: 5, left: -18, bottom: 0 }}><CartesianGrid vertical={false} stroke="#eef2ed" strokeDasharray="3 4" /><XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#9aa89c', fontSize: 11 }} dy={12} /><YAxis tickLine={false} axisLine={false} tick={{ fill: '#a0ada2', fontSize: 11 }} tickFormatter={(value) => `$${value}k`} /><Tooltip cursor={{ fill: '#f4f8f4' }} formatter={(value) => [`$${value}k`, 'Sales']} contentStyle={{ border: '1px solid #e8efe8', borderRadius: 14, boxShadow: '0 12px 35px rgba(20,60,30,.08)' }} /><Bar dataKey="sales" fill="#a9dac3" activeBar={{ fill: '#07925c' }} radius={[7, 7, 0, 0]} /></BarChart></ResponsiveContainer></div>
      </section>
      <section className={`${panelClass} p-5 sm:p-6`}><div className="flex items-start justify-between"><div><p className="text-base font-semibold text-[#26352b]">Store pulse</p><p className="mt-1 text-xs text-[#9ba89d]">Today at a glance</p></div><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eef8f1] text-[#078c59]"><PackageCheck size={18} /></span></div><div className="mt-8 rounded-2xl bg-[#e8f5ed] p-5"><p className="text-xs font-medium text-[#6f9479]">Today’s sales</p><strong className="mt-2 block text-3xl font-bold tracking-tight text-[#1e4730]">$2,460.00</strong><p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#118556]"><ArrowUpRight size={14} /> 18.4% from yesterday</p></div><div className="mt-5 space-y-4">{[['Orders to process', '12'], ['Low stock items', '08'], ['New messages', '05']].map(([label, value]) => <div key={label} className="flex items-center justify-between border-b border-[#f0f2ef] pb-3 text-sm"><span className="text-[#7f8d82]">{label}</span><strong className="font-semibold text-[#2c4332]">{value}</strong></div>)}</div></section>
    </div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(290px,0.85fr)_minmax(0,1.75fr)]">
      <section className={`${panelClass} p-5 sm:p-6`}><div className="flex items-center justify-between"><h2 className="text-base font-semibold text-[#26352b]">Quick actions</h2><span className="text-xs text-[#9aa79b]">Go to workspace</span></div><div className="mt-5 grid gap-3">{[{ to: '/admin/dashboard/addproduct', label: 'Add a new product', icon: Box }, { to: '/admin/dashboard/allorders', label: 'Manage orders', icon: ShoppingBag }, { to: '/admin/dashboard/contacts', label: 'View messages', icon: Users }].map(({ to, label, icon: Icon }) => <Link key={to} to={to} className="flex items-center gap-3 rounded-xl bg-[#f7f9f7] p-3.5 text-sm font-medium text-[#415447] transition hover:bg-[#e9f4ec]"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-[#0b8c59]"><Icon size={17} /></span>{label}<ArrowRight size={15} className="ml-auto text-[#a1b2a3]" /></Link>)}</div></section>
      <section className={`${panelClass} min-w-0 p-5 sm:p-6`}><div className="flex items-center justify-between gap-3"><div><h2 className="text-base font-semibold text-[#26352b]">Recent orders</h2><p className="mt-1 text-xs text-[#9ba89d]">Sample activity preview</p></div><Link to="/admin/dashboard/allorders" className="inline-flex items-center gap-1 text-xs font-semibold text-[#078c59]">View all <ArrowRight size={14} /></Link></div><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[520px] text-left"><thead className="bg-[#f6f8f6] text-[11px] text-[#98a59a]"><tr>{['Order', 'Product', 'Date', 'Amount', 'Status'].map((head) => <th key={head} className="rounded-sm px-3 py-2.5 font-medium">{head}</th>)}</tr></thead><tbody className="divide-y divide-[#f0f3ef]">{recent.map((row) => <tr key={row.id} className="text-xs"><td className="px-3 py-4 font-semibold text-[#287a4f]">{row.id}</td><td className="px-3 py-4 text-[#314135]">{row.product}</td><td className="px-3 py-4 text-[#8a988c]">{row.date}</td><td className="px-3 py-4 font-medium text-[#314135]">{money(row.amount)}</td><td className="px-3 py-4"><StatusPill tone={row.status === 'Delivered' ? 'green' : 'amber'}>{row.status}</StatusPill></td></tr>)}</tbody></table></div></section>
    </div>
  </AdminLayout>
);

export default Dashboard;
