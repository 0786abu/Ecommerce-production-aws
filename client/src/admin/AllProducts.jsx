import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Edit3, Eye, PackagePlus, Trash2 } from 'lucide-react';
import { Delete_Productt, Fetch_Products } from '../redux/action/productAction';
import AdminLayout from './AdminLayout';
import { DeleteDialog, EmptyState, money, panelClass, primaryButton, SearchField, StatusPill } from './adminUi';

const AllProducts = () => {
  const dispatch = useDispatch();
  const { products = [], loading, createloading } = useSelector((state) => state.Product);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [deleteItem, setDeleteItem] = useState(null);
  useEffect(() => { dispatch(Fetch_Products()); }, [dispatch]);
  const categories = useMemo(() => ['All categories', ...new Set(products.map((item) => item.category).filter(Boolean))], [products]);
  const filtered = useMemo(() => products.filter((item) => (category === 'All categories' || item.category === category) && `${item.title} ${item.brand} ${item.category}`.toLowerCase().includes(query.toLowerCase())), [products, query, category]);
  const lowStock = products.filter((item) => Number(item.stock) > 0 && Number(item.stock) < 10).length;
  const onDelete = async () => { if (!deleteItem) return; await dispatch(Delete_Productt(deleteItem._id)); setDeleteItem(null); };

  return <AdminLayout title="Products" subtitle="Manage your catalog, pricing and stock." actions={<Link to="/admin/dashboard/addproduct" className={primaryButton}><PackagePlus size={17} /> Add product</Link>}>
    <div className="mb-5 grid gap-3 sm:grid-cols-3">{[['Total products', products.length], ['Active listings', products.filter((item) => item.stock > 0).length], ['Low stock', lowStock]].map(([label, value]) => <div key={label} className={`${panelClass} p-4`}><p className="text-xs text-[#8a998d]">{label}</p><strong className="mt-2 block text-2xl font-bold tracking-tight text-[#2b4132]">{value}</strong></div>)}</div>
    <section className={panelClass}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eef1ed] p-5"><div><h2 className="text-base font-semibold text-[#2b392e]">All products <span className="ml-1 text-sm font-normal text-[#9da99e]">({filtered.length})</span></h2><p className="mt-1 text-xs text-[#9ba79d]">Browse and update your store inventory</p></div><div className="flex w-full flex-wrap gap-2 sm:w-auto"><div className="min-w-[210px] flex-1"><SearchField value={query} onChange={setQuery} placeholder="Search products" /></div><select aria-label="Filter category" value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-[#e2e9e3] bg-white px-3 py-2.5 text-xs text-[#59705f] outline-none focus:border-[#55aa7a]">{categories.map((item) => <option key={item}>{item}</option>)}</select></div></div>
      {loading && !products.length ? <div className="p-10 text-center text-sm text-[#8b9a8e]">Loading products...</div> : !filtered.length ? <EmptyState title="No products found" description="Try a different search or add a new item to your catalog." /> : <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left"><thead className="bg-[#f8faf8] text-[11px] uppercase tracking-[0.1em] text-[#9aa89d]"><tr>{['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((label) => <th key={label} className="px-5 py-3.5 font-semibold">{label}</th>)}</tr></thead><tbody className="divide-y divide-[#f0f3ef]">{filtered.map((item) => <tr key={item._id} className="transition hover:bg-[#fbfdfb]"><td className="px-5 py-3.5"><div className="flex items-center gap-3"><div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#f1f5f1]">{item.images?.[0] ? <img src={item.images[0]} alt="" loading="lazy" className="h-full w-full object-contain" /> : <PackagePlus size={20} className="text-[#8eaa96]" />}</div><div className="min-w-0"><p className="max-w-[240px] truncate text-sm font-semibold text-[#2d3f32]" title={item.title}>{item.title}</p><p className="mt-1 text-xs text-[#9aa79b]">{item.brand || 'Unbranded'} · {item._id?.slice(-6)}</p></div></div></td><td className="px-5 py-3.5 text-xs text-[#6e7e71]">{item.category}</td><td className="px-5 py-3.5"><span className="text-sm font-semibold text-[#2f4635]">{money(item.price)}</span>{item.discount > 0 && <p className="mt-1 text-[11px] text-[#168a58]">{item.discount}% off</p>}</td><td className="px-5 py-3.5 text-sm text-[#607263]">{item.stock}</td><td className="px-5 py-3.5"><StatusPill tone={item.stock <= 0 ? 'red' : item.stock < 10 ? 'amber' : 'green'}>{item.stock <= 0 ? 'Out of stock' : item.stock < 10 ? 'Low stock' : 'Active'}</StatusPill></td><td className="px-5 py-3.5"><div className="flex items-center gap-1"><Link to={`/detail/${item._id}`} title="View product" aria-label={`View ${item.title}`} className="rounded-lg p-2 text-[#7e9081] hover:bg-[#edf6ef] hover:text-[#168756]"><Eye size={17} /></Link><Link to={`/admin/dashboard/update/${item._id}`} title="Edit product" aria-label={`Edit ${item.title}`} className="rounded-lg p-2 text-[#7e9081] hover:bg-[#edf6ef] hover:text-[#168756]"><Edit3 size={17} /></Link><button type="button" onClick={() => setDeleteItem(item)} title="Delete product" aria-label={`Delete ${item.title}`} className="rounded-lg p-2 text-[#b88a86] hover:bg-[#fff1ef] hover:text-[#b8554e]"><Trash2 size={17} /></button></div></td></tr>)}</tbody></table></div>}
      <div className="flex items-center justify-between gap-3 border-t border-[#eef1ed] px-5 py-4 text-xs text-[#9ca89e]"><span>Showing {filtered.length} of {products.length} products</span><ArrowUpRight size={16} className="text-[#91ad98]" /></div>
    </section>
    <DeleteDialog item={deleteItem?.title} label="product" busy={createloading} onCancel={() => setDeleteItem(null)} onConfirm={onDelete} />
  </AdminLayout>;
};

export default AllProducts;
