import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail } from 'lucide-react';

const Footer = () => <footer className="store-footer">
  <div className="store-container">
    <div className="store-footer-main">
      <div className="store-footer-about"><Link to="/" className="store-brand"><span className="store-brand-mark">G</span><span>GADGET<span className="store-brand-dot">.</span></span></Link><p>Good tech makes the everyday feel extraordinary. Find the right gear for whatever comes next.</p></div>
      <div className="store-footer-links"><h3>Explore</h3><Link to="/shop">All products</Link><Link to="/popular">Popular picks</Link><Link to="/discounted">Current offers</Link></div>
      <div className="store-footer-links"><h3>Company</h3><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/profile">My account</Link></div>
      <div className="store-footer-contact"><h3>Need a hand?</h3><p>Questions about a product or an order? We are here to help.</p><Link to="/contact">Get in touch <ArrowUpRight size={16} /></Link></div>
    </div>
    <div className="store-footer-bottom"><span>© {new Date().getFullYear()} Gadget. All rights reserved.</span><div><Link to="/contact" aria-label="Contact us"><Mail size={18} /></Link><Link to="/contact" aria-label="Social media"><Instagram size={18} /></Link></div></div>
  </div>
</footer>;

export default Footer;
