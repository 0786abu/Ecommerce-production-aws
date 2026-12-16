import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { Fetch_Products } from '../redux/action/productAction';
import ProductCard from './ProductCard';

const categories = [
  'Computers Monitor & Laptop', 'Wireless & Watches', 'Ipad Phone & Tablets',
  'Camera Bluetooth & Headset', 'Planer & Virtual', 'Spinning Reel & Kettle',
  'Exercise Bike & Shaver Clean',
];
const brands = ['Sony', 'Logitech', 'Samsung', 'Apple', 'Deepcool'];

const Shop = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.Product);
  const [category, setCategory] = useState(new URLSearchParams(location.search).get('category') || '');
  const [brand, setBrand] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => { setCategory(new URLSearchParams(location.search).get('category') || ''); }, [location.search]);
  useEffect(() => { dispatch(Fetch_Products(category, brand, minPrice, maxPrice)); }, [dispatch, category, brand, minPrice, maxPrice]);

  const clearFilters = () => { setCategory(''); setBrand(''); setMinPrice(''); setMaxPrice(''); navigate('/shop', { replace: true }); };
  const hasFilters = Boolean(category || brand || minPrice || maxPrice);

  return (
    <main className="storefront store-list-page">
      <div className="store-page-intro store-container"><p className="store-eyebrow">THE COMPLETE COLLECTION</p><h1>Find your next favorite.</h1><p>Thoughtful tech for the way you live, work, and play.</p></div>
      <div className="store-container store-shop-layout">
        <aside className={`store-filters ${filtersOpen ? 'is-open' : ''}`}>
          <div className="store-filter-heading"><h2>Filters</h2><button className="store-filter-mobile-close" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)}><X size={20} /></button></div>
          <div className="store-filter-group"><h3>Category</h3>{categories.map((item) => <label key={item} className="store-filter-option"><input type="radio" name="category" checked={category === item} onChange={() => setCategory(item)} /><span>{item}</span></label>)}</div>
          <div className="store-filter-group"><h3>Brand</h3>{brands.map((item) => <label key={item} className="store-filter-option"><input type="radio" name="brand" checked={brand === item} onChange={() => setBrand(item)} /><span>{item}</span></label>)}</div>
          <div className="store-filter-group"><h3>Price range</h3><div className="store-price-inputs"><input type="number" min="0" placeholder="Min" aria-label="Minimum price" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} /><span>—</span><input type="number" min="0" placeholder="Max" aria-label="Maximum price" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} /></div></div>
          {hasFilters && <button type="button" className="store-clear-filters" onClick={clearFilters}>Clear all filters <X size={15} /></button>}
        </aside>
        <section className="store-shop-results">
          <div className="store-results-toolbar"><span>{loading ? 'Loading products...' : `${products?.length || 0} products`}</span><button type="button" className="store-filter-toggle" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={18} /> Filters</button></div>
          {loading ? <div className="store-product-grid store-shop-grid" aria-label="Loading products">{Array.from({ length: 6 }).map((_, index) => <div className="store-card-skeleton" key={index} />)}</div> : products?.length ? <div className="store-product-grid store-shop-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div> : <div className="store-empty"><h2>No products found</h2><p>Try changing a filter or explore the full collection.</p>{hasFilters && <button type="button" className="store-button store-button-primary" onClick={clearFilters}>Clear filters</button>}</div>}
        </section>
      </div>
      {filtersOpen && <button type="button" className="store-filter-backdrop" aria-label="Close filters" onClick={() => setFiltersOpen(false)} />}
    </main>
  );
};

export default Shop;
