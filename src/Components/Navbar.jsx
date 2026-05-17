// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import brand from "../assets/brand.png";
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { FaCaretDown, FaBars, FaTimes, FaTrashAlt } from "react-icons/fa";
import { useCart } from "../Components/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const Menu = [
  { id: 1, name: "Home", type: "page", link: "/#" },
  { id: 2, name: "Top Rated", type: "section", link: "top-rated" },
  { id: 3, name: "Womens Wear", type: "page", link: "/women-wears" },
  { id: 4, name: "Mens Wear", type: "page", link: "/mens-wear" },
  { id: 5, name: "Items", type: "page", link: "/accessories" },
];

const DropdownLinks = [
  { id: 1, name: "Trending Products", type: "section", link: "top-trending" },
  { id: 3, name: "Top Rated", type: "section", link: "top-rated" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { cartItems, removeFromCart, increaseQty, decreaseQty, total } =
    useCart();
  const cartCount = cartItems.reduce((s, it) => s + (it.quantity || 0), 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHomeClick = () => {
    if (location.pathname === "/") {
      scroll.scrollToTop();
    } else {
      navigate("/");
    }
  };

  const normalize = (link) => {
    if (!link) return "";
    if (link.startsWith("/#")) return link.slice(2);
    if (link.startsWith("#")) return link.slice(1);
    if (link.startsWith("/")) return link.slice(1);
    return link;
  };

  const formatNaira = (n) =>
    typeof n === "number" ? n.toLocaleString("en-NG") : n;

  return (
    <section
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-white py-4"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Brand */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleHomeClick();
          }}
        >
          <img src={brand} alt="brand" className="h-16 w-16 drop-shadow-sm transition-transform hover:scale-105" />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-6">
          {Menu.map((data) => (
            <li key={data.id}>
              {data.name === "Home" ? (
                <span
                  onClick={handleHomeClick}
                  className="cursor-pointer inline-block px-2 text-gray-800 hover:text-orange-600 font-semibold transition-colors"
                >
                  {data.name}
                </span>
              ) : data.type === "page" ? (
                <Link
                  to={data.link}
                  className="inline-block px-2 text-gray-800 hover:text-orange-600 font-semibold transition-colors"
                >
                  {data.name}
                </Link>
              ) : (
                <ScrollLink
                  to={normalize(data.link)}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className="cursor-pointer inline-block px-2 text-gray-800 hover:text-orange-600 font-semibold transition-colors"
                >
                  {data.name}
                </ScrollLink>
              )}
            </li>
          ))}

          {/* Dropdown */}
          <li className="group relative cursor-pointer">
            <span className="flex items-center gap-1 text-gray-800 hover:text-orange-600 font-semibold py-2 transition-colors">
              Trending Products
              <FaCaretDown className="transition-transform duration-300 group-hover:rotate-180" />
            </span>
            <div className="absolute top-full left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 translate-y-4 transition-all duration-300 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2">
              <ul className="flex flex-col">
                {DropdownLinks.map((data) => (
                  <li key={data.id}>
                    {data.type === "section" ? (
                      <ScrollLink
                        to={normalize(data.link)}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium transition-colors"
                      >
                        {data.name}
                      </ScrollLink>
                    ) : (
                      <Link
                        to={data.link}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium transition-colors"
                      >
                        {data.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Desktop Search */}
          <div className="hidden sm:block relative group">
            <input
              type="text"
              placeholder="Search..."
              className="w-40 xl:w-56 bg-gray-100 group-hover:bg-white transition-all duration-300 rounded-full border border-transparent group-hover:border-orange-300 text-gray-800 px-4 py-2 focus:outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200"
            />
            <IoMdSearch className="text-gray-500 group-hover:text-orange-500 absolute top-1/2 -translate-y-1/2 right-3 text-lg transition-colors" />
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative p-2.5 rounded-full bg-gray-100 hover:bg-orange-100 transition-colors flex items-center justify-center"
          >
            <FaCartShopping className="text-gray-800 hover:text-orange-600 text-xl transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-gray-800 hover:text-orange-600 transition-colors"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars size={24} />
          </button>
        </div>
      </div>

      {/* === Mobile Full-Screen Menu === */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-white z-50 flex flex-col h-screen overflow-hidden"
          >
            <div className="container mx-auto px-6 py-4 flex justify-between items-center border-b border-gray-100">
              <img src={brand} alt="brand" className="h-16 w-16" />
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-gray-800 hover:text-orange-600 bg-gray-100 rounded-full"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8">
              {/* Mobile Search */}
              <div className="relative mb-8">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full bg-gray-50 rounded-2xl border border-gray-200 text-gray-800 px-5 py-4 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 text-lg"
                />
                <IoMdSearch className="text-gray-400 absolute top-1/2 -translate-y-1/2 right-4 text-2xl" />
              </div>

              {/* Links */}
              <ul className="space-y-6">
                {Menu.map((data, idx) => (
                  <motion.li
                    key={data.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    {data.name === "Home" ? (
                      <span
                        onClick={() => {
                          handleHomeClick();
                          setMenuOpen(false);
                        }}
                        className="block text-2xl font-bold text-gray-900 hover:text-orange-600"
                      >
                        {data.name}
                      </span>
                    ) : data.type === "page" ? (
                      <Link
                        to={data.link}
                        onClick={() => setMenuOpen(false)}
                        className="block text-2xl font-bold text-gray-900 hover:text-orange-600"
                      >
                        {data.name}
                      </Link>
                    ) : (
                      <ScrollLink
                        to={normalize(data.link)}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        onClick={() => setMenuOpen(false)}
                        className="block text-2xl font-bold text-gray-900 hover:text-orange-600"
                      >
                        {data.name}
                      </ScrollLink>
                    )}
                  </motion.li>
                ))}

                <motion.li
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Menu.length * 0.1 }}
                >
                  <details className="w-full group">
                    <summary className="cursor-pointer flex items-center justify-between text-2xl font-bold text-gray-900 hover:text-orange-600 list-none">
                      Trending Products
                      <FaCaretDown className="text-xl transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mt-4 pl-4 space-y-4 border-l-2 border-orange-100">
                      {DropdownLinks.map((data) =>
                        data.type === "section" ? (
                          <li key={data.id}>
                            <ScrollLink
                              to={normalize(data.link)}
                              smooth={true}
                              offset={-80}
                              duration={500}
                              onClick={() => setMenuOpen(false)}
                              className="block text-lg font-semibold text-gray-600 hover:text-orange-600"
                            >
                              {data.name}
                            </ScrollLink>
                          </li>
                        ) : (
                          <li key={data.id}>
                            <Link
                              to={data.link}
                              onClick={() => setMenuOpen(false)}
                              className="block text-lg font-semibold text-gray-600 hover:text-orange-600"
                            >
                              {data.name}
                            </Link>
                          </li>
                        )
                      )}
                    </ul>
                  </details>
                </motion.li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === Cart Drawer (Right Side) === */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[60]"
              onClick={() => setCartOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              className="fixed top-0 right-0 h-full w-full sm:w-[500px] lg:w-[600px] bg-white/95 backdrop-blur-2xl shadow-2xl z-[70] flex flex-col border-l border-white/50"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-100/50 bg-white/50">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 p-2.5 rounded-xl text-orange-600">
                    <FaCartShopping className="text-xl" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900">Your Cart</h3>
                  {cartCount > 0 && (
                    <span className="bg-gray-900 text-white text-sm font-bold px-3 py-1 rounded-full ml-2">
                      {cartCount} {cartCount === 1 ? 'item' : 'items'}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-all"
                >
                  <FaTimes size={22} />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <FaCartShopping className="text-6xl text-gray-300" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">Cart is empty</h4>
                  <p className="text-gray-500 font-medium max-w-[250px]">Looks like you haven't added anything to your cart yet.</p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-8 px-8 py-3.5 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30 transition-all text-lg w-full sm:w-auto"
                  >
                    Start Shopping
                  </button>
                </motion.div>
              ) : (
                <>
                  <ul className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-6 scrollbar-hide">
                    <AnimatePresence>
                      {cartItems.map((item, index) => (
                        <motion.li
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -50, scale: 0.95 }}
                          transition={{ delay: index * 0.05, type: "spring", stiffness: 300, damping: 25 }}
                          className="group relative flex gap-6 lg:gap-8 items-center bg-white p-5 lg:p-6 rounded-[2rem] border border-gray-100 hover:border-orange-200 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300"
                        >
                          <div className="relative w-28 h-28 lg:w-36 lg:h-36 bg-gray-50 rounded-3xl p-3 lg:p-4 flex flex-shrink-0 items-center justify-center overflow-hidden shadow-inner">
                            <img src={item.img} alt={item.title} className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          
                          <div className="flex-1 flex flex-col justify-between py-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-extrabold text-gray-900 text-xl lg:text-2xl leading-tight line-clamp-1 pr-4 mb-1">{item.title}</p>
                                <p className="text-sm lg:text-base font-semibold text-gray-500 mt-1 flex items-center gap-2">
                                  <span className="w-4 h-4 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: item.color || '#ddd' }}></span>
                                  {item.color}
                                </p>
                              </div>
                              <button
                                className="text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-full transition-colors absolute top-4 right-4 lg:top-6 lg:right-6"
                                onClick={() => removeFromCart(item.id)}
                                title="Remove item"
                              >
                                <FaTrashAlt size={18} />
                              </button>
                            </div>
                            
                            <div className="flex items-center justify-between mt-6 lg:mt-8">
                              <div className="flex items-center bg-gray-50 rounded-full border border-gray-200/60 p-1">
                                <button
                                  className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center text-gray-600 hover:text-orange-600 hover:bg-white hover:shadow-md rounded-full font-bold transition-all text-xl"
                                  onClick={() => decreaseQty(item.id)}
                                >
                                  -
                                </button>
                                <span className="text-base lg:text-lg font-extrabold w-8 text-center text-gray-900">{item.quantity}</span>
                                <button
                                  className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center text-gray-600 hover:text-orange-600 hover:bg-white hover:shadow-md rounded-full font-bold transition-all text-xl"
                                  onClick={() => increaseQty(item.id)}
                                >
                                  +
                                </button>
                              </div>
                              <p className="font-black text-gray-900 text-xl lg:text-2xl tracking-tight">
                                ₦{formatNaira(item.price * item.quantity)}
                              </p>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  <div className="p-6 lg:p-10 bg-white border-t border-gray-100 shadow-[0_-20px_40px_rgba(0,0,0,0.03)] z-10">
                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between text-gray-500 font-semibold text-lg">
                        <span>Subtotal</span>
                        <span>₦{formatNaira(total)}</span>
                      </div>
                      <div className="flex justify-between text-gray-500 font-semibold text-lg">
                        <span>Shipping</span>
                        <span className="text-green-500 font-bold bg-green-50 px-3 py-1 rounded-full text-sm">Free</span>
                      </div>
                      <div className="h-px w-full bg-gray-100 my-4"></div>
                      <div className="flex justify-between font-black text-3xl text-gray-900 items-end">
                        <span className="text-2xl text-gray-600">Total</span>
                        <span className="text-orange-600 bg-orange-50 px-4 py-1 rounded-xl">₦{formatNaira(total)}</span>
                      </div>
                    </div>
                    <button className="relative w-full overflow-hidden bg-gray-900 text-white font-extrabold py-5 rounded-2xl hover:bg-orange-600 transition-colors shadow-xl hover:shadow-orange-500/30 text-xl group">
                      <span className="relative z-10">Proceed to Checkout</span>
                      <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                    </button>
                    <p className="text-center text-sm text-gray-400 font-semibold mt-6 flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7a4 4 0 00-8 0v4h8z"></path></svg>
                      Secure Encrypted Checkout
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Navbar;
