/* eslint-disable react/prop-types */
import { useState } from 'react';
import { ImagePlus, Plus, Save, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Craete_Product, Update_product } from '../redux/action/productAction';
import { fieldClass, panelClass, primaryButton, secondaryButton } from './adminUi';

const categories = ['Computers Monitor & Laptop', 'Wireless & Watches', 'Ipad Phone & Tablets', 'Camera Bluetooth & Headset', 'Planer & Virtual', 'Spinning Reel & Kettle', 'Exercise Bike & Shaver Clean'];
const brands = ['Sony', 'Logitech', 'Samsung', 'Apple', 'Deepcool'];
const field = (label, control, hint) => <label className="block"><span className="mb-2 block text-xs font-semibold text-[#526255]">{label}</span>{control}{hint && <span className="mt-1.5 block text-[11px] text-[#9ba89d]">{hint}</span>}</label>;
const initial = (product) => ({ title: product?.title || '', category: product?.category || '', brand: product?.brand || '', description: product?.description || '', price: product?.price ?? '', stock: product?.stock ?? '', discount: product?.discount ?? 0, type: product?.type || 'Electronic', colors: product?.colors || [], images: product?.images || [], featured: Boolean(product?.featured) });

const ProductForm = ({ product, mode = 'create' }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { createloading } = useSelector((state) => state.Product);
  const [form, setForm] = useState(() => initial(product));
  const [files, setFiles] = useState([]);
  const [newColor, setNewColor] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const addColor = () => { const value = newColor.trim(); if (value && !form.colors.some((item) => item.toLowerCase() === value.toLowerCase())) update('colors', [...form.colors, value]); setNewColor(''); };

  const upload = async () => Promise.all(files.map(async (file) => {
    const data = new FormData();
    data.append('file', file);
    data.append('upload_preset', 'electronic');
    const response = await fetch('https://api.cloudinary.com/v1_1/dvshyja15/image/upload', { method: 'POST', body: data });
    if (!response.ok) throw new Error(`Could not upload ${file.name}. Please try again.`);
    return (await response.json()).secure_url;
  }));

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.images.length && !files.length) { setError('Add at least one product image.'); return; }
    setUploading(true);
    try {
      const uploaded = files.length ? await upload() : [];
      const payload = { ...form, images: [...form.images, ...uploaded], price: Number(form.price), stock: Number(form.stock), discount: Number(form.discount) };
      const saved = await dispatch(mode === 'edit' ? Update_product(payload, product._id) : Craete_Product(payload));
      if (saved) {
        setFiles([]);
        if (mode === 'create') navigate('/admin/dashboard/products');
        else setForm(initial(saved));
      }
    } catch (uploadError) {
      setError(uploadError.message || 'Image upload failed.');
    } finally { setUploading(false); }
  };

  return <form onSubmit={submit} className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)]">
    <div className="space-y-5">
      <section className={`${panelClass} p-5 sm:p-7`}><div className="mb-6"><h2 className="text-base font-semibold text-[#283a2c]">Basic information</h2><p className="mt-1 text-xs text-[#9aa69c]">The details customers see on your storefront.</p></div><div className="space-y-5">
        {field('Product name', <input required value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g. Wireless Studio Headphones" className={fieldClass} />)}
        {field('Description', <textarea required rows={6} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe the product, its features and what makes it special..." className={`${fieldClass} resize-y`} />)}
        <div className="grid gap-4 sm:grid-cols-2">{field('Category', <select required value={form.category} onChange={(e) => update('category', e.target.value)} className={fieldClass}><option value="">Select category</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select>)}{field('Brand', <select required value={form.brand} onChange={(e) => update('brand', e.target.value)} className={fieldClass}><option value="">Select brand</option>{brands.map((item) => <option key={item} value={item}>{item}</option>)}</select>)}</div>
        {field('Product type', <select required value={form.type} onChange={(e) => update('type', e.target.value)} className={fieldClass}><option value="Electronic">Electronic</option></select>)}
      </div></section>
      <section className={`${panelClass} p-5 sm:p-7`}><h2 className="mb-5 text-base font-semibold text-[#283a2c]">Pricing & inventory</h2><div className="grid gap-4 sm:grid-cols-3">{field('Price ($)', <input required min="0.01" step="0.01" type="number" value={form.price} onChange={(e) => update('price', e.target.value)} className={fieldClass} />)}{field('Stock units', <input required min="1" step="1" type="number" value={form.stock} onChange={(e) => update('stock', e.target.value)} className={fieldClass} />)}{field('Discount (%)', <input min="0" max="100" step="1" type="number" value={form.discount} onChange={(e) => update('discount', e.target.value)} className={fieldClass} />)}</div></section>
    </div>
    <div className="space-y-5">
      <section className={`${panelClass} p-5 sm:p-7`}><div className="mb-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf6ed] text-[#148759]"><ImagePlus size={20} /></span><div><h2 className="text-base font-semibold text-[#283a2c]">Product images</h2><p className="text-xs text-[#9aa69c]">Multiple images supported</p></div></div><label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dce9de] bg-[#f9fbf9] px-4 text-center transition hover:border-[#7dbb94] hover:bg-[#f1f8f2]"><ImagePlus size={25} className="text-[#5c9b71]" /><span className="mt-2 text-sm font-medium text-[#45644d]">Choose image files</span><span className="mt-1 text-[11px] text-[#a1aca3]">PNG, JPG or WebP</span><input type="file" multiple accept="image/*" className="sr-only" onChange={(event) => setFiles((current) => [...current, ...Array.from(event.target.files)])} /></label>
        {form.images.length > 0 && <div className="mt-4 grid grid-cols-3 gap-2">{form.images.map((image, index) => <div key={`${image}-${index}`} className="relative aspect-square overflow-hidden rounded-xl bg-[#f3f6f2]"><img src={image} alt={`Product image ${index + 1}`} className="h-full w-full object-contain" /><button type="button" onClick={() => update('images', form.images.filter((_, imageIndex) => imageIndex !== index))} aria-label={`Remove image ${index + 1}`} className="absolute right-1 top-1 rounded-full bg-white p-1 text-[#a95650] shadow"><X size={13} /></button></div>)}</div>}
        {files.length > 0 && <div className="mt-3 space-y-2">{files.map((file, index) => <div key={`${file.name}-${index}`} className="flex items-center justify-between gap-2 rounded-lg bg-[#f3f7f3] px-3 py-2 text-xs text-[#66786a]"><span className="min-w-0 truncate">{file.name}</span><button type="button" onClick={() => setFiles(files.filter((_, fileIndex) => fileIndex !== index))} aria-label={`Remove ${file.name}`}><X size={14} /></button></div>)}</div>}
      </section>
      <section className={`${panelClass} p-5 sm:p-7`}><h2 className="mb-4 text-base font-semibold text-[#283a2c]">Colors & visibility</h2><div className="flex gap-2"><input value={newColor} onChange={(e) => setNewColor(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addColor(); } }} placeholder="Add a color" className={fieldClass} /><button type="button" onClick={addColor} aria-label="Add color" className={secondaryButton}><Plus size={17} /></button></div><div className="mt-3 flex flex-wrap gap-2">{form.colors.map((item, index) => <span key={`${item}-${index}`} className="inline-flex items-center gap-1 rounded-full bg-[#e8f4eb] px-3 py-1.5 text-xs font-medium text-[#32714a]">{item}<button type="button" onClick={() => update('colors', form.colors.filter((_, i) => i !== index))} aria-label={`Remove ${item}`}><X size={13} /></button></span>)}</div><label className="mt-6 flex items-center gap-3 rounded-xl bg-[#f7f9f7] p-3 text-sm text-[#536858]"><input type="checkbox" checked={form.featured} onChange={(e) => update('featured', e.target.checked)} className="accent-[#078c59]" /> Feature this product</label></section>
      {error && <p role="alert" className="rounded-xl bg-[#fff0ed] p-3 text-sm text-[#b4584f]">{error}</p>}
      <button type="submit" disabled={uploading || createloading} className={`${primaryButton} w-full py-3.5`}><Save size={17} />{uploading ? 'Uploading images...' : createloading ? 'Saving...' : mode === 'edit' ? 'Save changes' : 'Publish product'}</button>
    </div>
  </form>;
};

export default ProductForm;
