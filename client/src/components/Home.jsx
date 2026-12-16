/* eslint-disable react/prop-types */
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, Headphones, Laptop2, ShieldCheck, Smartphone, Truck, Watch } from 'lucide-react';
import { Fetch_Discounted, Fetch_Popular } from '../redux/action/productAction';
import ProductCard from './ProductCard';
import HeroCarousel from './HeroCarousel';

const categories = [
  { label: 'Phones & tablets', icon: Smartphone, query: 'Ipad Phone & Tablets' },
  { label: 'Computers', icon: Laptop2, query: 'Computers Monitor & Laptop' },
  { label: 'Audio', icon: Headphones, query: 'Camera Bluetooth & Headset' },
  { label: 'Wearables', icon: Watch, query: 'Wireless & Watches' },
];

const ProductSection = ({ eyebrow, title, description, products, loading, href, badge }) => (
  <section className="store-section store-container">
    <div className="store-section-heading">
      <div>
        <p className="store-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="store-section-description">{description}</p>
      </div>
      <Link to={href} className="store-text-link">View all <ArrowRight size={17} /></Link>
    </div>
    {loading ? (
      <div className="store-product-grid" aria-label="Loading products">
        {Array.from({ length: 4 }).map((_, index) => <div className="store-card-skeleton" key={index} />)}
      </div>
    ) : products?.length ? (
      <div className="store-product-grid">
        {products.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} badge={badge} />)}
      </div>
    ) : <p className="store-empty">Products will appear here soon. Browse the full collection in the meantime.</p>}
  </section>
);

const Home = () => {
  const { popular, popularloading, discounted, discloading } = useSelector((state) => state.Product);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(Fetch_Popular());
    dispatch(Fetch_Discounted());
  }, [dispatch]);

  return (
    <main className="storefront">
      <HeroCarousel />

      <div className="store-benefits">
        <div className="store-container store-benefits-grid">
          <div><Truck size={22} /><span><strong>Fast delivery</strong><small>Right to your doorstep</small></span></div>
          <div><ShieldCheck size={22} /><span><strong>Shop confidently</strong><small>Quality you can count on</small></span></div>
          <div><Headphones size={22} /><span><strong>Here to help</strong><small>Support when you need it</small></span></div>
        </div>
      </div>

      <section className="store-categories store-container">
        <div className="store-section-heading">
          <div><p className="store-eyebrow">FIND YOUR NEXT FAVORITE</p><h2>Shop by category</h2></div>
          <Link to="/shop" className="store-text-link">All products <ArrowRight size={17} /></Link>
        </div>
        <div className="store-category-grid">
          {categories.map(({ label, icon: Icon, query }, index) => (
            <Link to={`/shop?category=${encodeURIComponent(query)}`} className="store-category" key={label}>
              <span className="store-category-number">0{index + 1}</span><Icon size={36} strokeWidth={1.4} /><strong>{label}</strong><ArrowRight size={18} className="store-category-arrow" />
            </Link>
          ))}
        </div>
      </section>

      <ProductSection eyebrow="CUSTOMER FAVORITES" title="The popular edit" description="The devices everyone is talking about." products={popular} loading={popularloading} href="/popular" badge="POPULAR" />

      <section className="store-feature store-container">
        <div className="store-feature-copy"><p className="store-eyebrow">UPGRADE YOUR EVERYDAY</p><h2>See beyond<br />the ordinary.</h2><p>Make room for a whole new perspective with tech built for discovery.</p><Link to="/shop" className="store-button store-button-light">Explore the collection <ArrowRight size={18} /></Link></div>
        <div className="store-feature-image"><img src="/images/product-2.1.jpg" alt="Virtual reality headset" loading="lazy" /></div>
      </section>

      <ProductSection eyebrow="SMARTER SPENDING" title="Worth the look" description="Good tech feels even better at a great price." products={discounted} loading={discloading} href="/discounted" />

      <section className="store-last-call store-container"><div><p className="store-eyebrow">READY WHEN YOU ARE</p><h2>Find something brilliant.</h2><p>Your next favorite device is just a few clicks away.</p></div><Link to="/shop" className="store-button store-button-primary">Start shopping <ArrowRight size={18} /></Link></section>
    </main>
  );
};

export default Home;
