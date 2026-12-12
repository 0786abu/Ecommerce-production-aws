import { Link } from "react-router-dom"


const Footer = () => {
  return (
    <div>
       <footer className="bg-white pt-12 border-t mt-10 pb-6 px-10 font-sans tracking-wide relative">
  <div className="max-w-screen-xl mx-auto">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <h2 className=" text-sm uppercase font-semibold mb-4">Quick Links</h2>
        <ul className="space-y-3">
          <li>
            <Link to="/" className="text-black  text-sm transition-all">Home</Link>
          </li>
          <li>
            <Link to="/shop" className="text-black  text-sm transition-all">Products</Link>
          </li>
          <li>
            <Link to="/popular" className="text-black  text-sm transition-all">Popular Products</Link>
          </li>
        </ul>
      </div>
      <div>
        <h2 className=" text-sm uppercase font-semibold mb-4">User</h2>
        <ul className="space-y-3">
          <li>
            <Link to="/profile" className="text-black  text-sm transition-all">Profile</Link>
          </li>
          <li>
            <Link to="/cart" className="text-black  text-sm transition-all">Cart</Link>
          </li>
          <li>
            <Link to="/favourites" className="text-black  text-sm transition-all">Whish Lst</Link>
          </li>
        </ul>
      </div>
      <div>
        <h2 className=" text-sm uppercase font-semibold mb-4">Company</h2>
        <ul className="space-y-3">
          <li>
            <a href="/about" className="text-black  text-sm transition-all">About</a>
          </li>
          <li>
            <a href="javascript:void(0)" className="text-black  text-sm transition-all">Privacy Policy</a>
          </li>
          <li>
            <Link to="/contact" className="text-black  text-sm transition-all">Contact Us</Link>
          </li>
        </ul>
      </div>
      <div className="flex items-center lg:justify-center max-sm:-order-1">
        <Link to="/"><img src="/images/logo.png" alt="logo" className="sm:w-56 w-40" /></Link>
      </div>
    </div>
    <hr className="mt-12 mb-6 border-gray-600" />
    <div className="flex justify-center">
      <p className="text-black text-sm">© harri@shop. All rights reserved.
      </p>
    </div>
  </div>
</footer>

    </div>
  )
}

export default Footer