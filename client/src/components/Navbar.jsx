import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, LogOut, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { Logoutt, Single_User } from '../redux/action/userAction';
import { Fetch_Carts } from '../redux/action/cartAction';
import { Fetch_Favourites } from '../redux/action/favouriteAction';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [search, setSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { carts } = useSelector((state) => state.Cart);
  const { favourites } = useSelector((state) => state.Favourite);
  const { loading } = useSelector((state) => state.Auth);
  let user = null;
  try { user = JSON.parse(localStorage.getItem('user')); } catch { user = null; }

  useEffect(() => {
    dispatch(Fetch_Carts());
    dispatch(Fetch_Favourites());
    dispatch(Single_User());
  }, [dispatch]);

  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onEscape = (event) => { if (event.key === 'Escape') setSearchOpen(false); };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    if (!search.trim()) return;
    navigate(`/search/${encodeURIComponent(search.trim())}`);
    setSearch('');
    setSearchOpen(false);
  };

  if (location.pathname === '/verification') return null;

  return (
    <>
      <div className="store-announcement"><span>Discover your next upgrade</span><span className="store-announcement-divider">◆</span><Link to="/shop">Explore the collection <ArrowRight size={13} /></Link></div>
      <header className="store-header">
        <nav className="store-nav store-container" aria-label="Main navigation">
          <Link to="/" className="store-brand" aria-label="Gadget home"><span className="store-brand-mark">G</span><span>GADGET<span className="store-brand-dot">.</span></span></Link>
          <div className={`store-nav-links ${menuOpen ? 'is-open' : ''}`}>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/popular">Popular</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
          <div className="store-nav-actions">
            <button type="button" aria-label="Search products" onClick={() => setSearchOpen(true)}><Search size={21} /></button>
            {user && <Link to="/favourites" aria-label="Favourites" className="store-nav-icon"><Heart size={21} />{favourites?.length > 0 && <span className="store-icon-count">{favourites.length}</span>}</Link>}
            {user && <Link to="/cart" aria-label="Shopping cart" className="store-nav-icon"><ShoppingBag size={21} />{carts?.length > 0 && <span className="store-icon-count">{carts.length}</span>}</Link>}
            {user?.isVerified ? (
              <div className="store-account">
                <button type="button" className="store-avatar" aria-label="Account menu" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)}>{user.profile ? <img src={user.profile} alt="" /> : <UserRound size={19} />}</button>
                {accountOpen && <div className="store-account-menu"><Link to={user.role === 'admin' ? '/admin/dashboard' : '/profile'}>{user.role === 'admin' ? 'Dashboard' : 'My profile'}</Link><Link to="/myorders">My orders</Link><button type="button" onClick={() => { dispatch(Logoutt()); setAccountOpen(false); }}><LogOut size={16} /> {loading ? 'Signing out...' : 'Sign out'}</button></div>}
              </div>
            ) : <Link to="/login" className="store-signin"><UserRound size={18} /><span>Sign in</span></Link>}
            <button type="button" className="store-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </nav>
      </header>
      {searchOpen && <div className="store-search-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}><div className="store-search-dialog" role="dialog" aria-modal="true" aria-label="Search products"><button type="button" className="store-search-close" aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={22} /></button><p className="store-eyebrow">WHAT ARE YOU LOOKING FOR?</p><h2>Find your next favorite.</h2><form onSubmit={handleSearch}><Search size={21} /><input autoFocus type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search phones, headphones, laptops..." aria-label="Search products" /><button type="submit" aria-label="Submit search"><ArrowRight size={20} /></button></form></div></div>}
    </>
  );
};

export default Navbar;
