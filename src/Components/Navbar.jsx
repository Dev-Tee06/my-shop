// src/components/Navbar.jsx
import { useState } from "react";
import brand from "../assets/brand.png";
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { FaCaretDown, FaBars, FaTimes } from "react-icons/fa";
import { useCart } from "../Components/CartContext";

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

  const location = useLocation();
  const navigate = useNavigate();

  const { cartItems, removeFromCart, increaseQty, decreaseQty, total } =
    useCart();
  const cartCount = cartItems.reduce((s, it) => s + (it.quantity || 0), 0);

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
    <section className="fixed top-0 w-full shadow-md bg-white duration-200 z-40">
      <div className="container flex justify-between items-center py-3">
        {/* Brand */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleHomeClick();
          }}
        >
          <img src={brand} alt="brand" className="h-20 w-20 ml-6" />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden sm:flex items-center gap-4">
          {Menu.map((data) => (
            <li key={data.id}>
              {data.name === "Home" ? (
                <span
                  onClick={handleHomeClick}
                  className="cursor-pointer inline-block px-4 hover:text-orange-600 text-orange-500 text-lg font-bold duration-200"
                >
                  {data.name}
                </span>
              ) : data.type === "page" ? (
                <Link
                  to={data.link}
                  className="inline-block px-4 hover:text-orange-600 text-orange-500 text-lg font-semibold duration-200"
                >
                  {data.name}
                </Link>
              ) : (
                <ScrollLink
                  to={normalize(data.link)}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className="cursor-pointer inline-block px-4 hover:text-orange-600 text-orange-500 text-lg font-bold duration-200"
                >
                  {data.name}
                </ScrollLink>
              )}
            </li>
          ))}

          {/* Dropdown */}
          <li className="group relative cursor-pointer">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-[2px] text-orange-500 text-lg font-bold py-2"
            >
              Trending Products
              <FaCaretDown className="transition-all duration-200 group-hover:rotate-180 text-orange-600" />
            </a>
            <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 shadow-md">
              <ul>
                {DropdownLinks.map((data) => {
                  if (data.type === "section") {
                    const target = normalize(data.link);
                    return (
                      <li key={data.id}>
                        {target ? (
                          <ScrollLink
                            to={target}
                            smooth={true}
                            offset={-80}
                            duration={500}
                            className="inline-block w-full rounded-md p-2 text-orange-600 hover:bg-orange-600 hover:text-white"
                          >
                            {data.name}
                          </ScrollLink>
                        ) : (
                          <a
                            href={data.link}
                            className="inline-block w-full rounded-md p-2 text-orange-600 hover:bg-orange-600 hover:text-white"
                          >
                            {data.name}
                          </a>
                        )}
                      </li>
                    );
                  } else {
                    return (
                      <li key={data.id}>
                        <Link
                          to={data.link}
                          className="inline-block w-full rounded-md p-2 text-orange-600 hover:bg-orange-600 hover:text-white"
                        >
                          {data.name}
                        </Link>
                      </li>
                    );
                  }
                })}
              </ul>
            </div>
          </li>
        </ul>

        {/* Right Section (Desktop) */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Search */}
          <div className="relative group">
            <input
              type="text"
              placeholder="Search"
              className="w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-orange-300 text-orange-600 font-bold px-3 py-1 focus:outline-none"
            />
            <IoMdSearch className="text-orange-500 absolute top-1/2 -translate-y-1/2 right-3" />
          </div>

          {/* Cart Button */}
          <div className="relative">
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              className="p-2 rounded-full hover:bg-orange-50 flex items-center gap-2"
            >
              <FaCartShopping className="text-orange-600 text-2xl drop-shadow-sm" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="sm:hidden flex items-center gap-4">
          {/* 🔸 Mobile Cart Button */}
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative p-2 rounded-full hover:bg-orange-50 flex items-center"
          >
            <FaCartShopping className="text-orange-600 text-2xl drop-shadow-sm" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <FaTimes size={24} className="text-orange-600 mr-2" />
            ) : (
              <FaBars size={24} className="text-orange-600 mr-2" />
            )}
          </button>
        </div>
      </div>

      {/* === Mobile Drawer Menu (Left Side) === */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <img src={brand} alt="brand" className="h-16 w-16" />
          <button
            onClick={() => setMenuOpen(false)}
            className="text-orange-600"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Mobile Nav Links */}
        <ul className="p-4 space-y-4">
          {Menu.map((data) => (
            <li key={data.id}>
              {data.name === "Home" ? (
                <span
                  onClick={() => {
                    handleHomeClick();
                    setMenuOpen(false);
                  }}
                  className="block py-2 text-orange-500 font-bold text-lg"
                >
                  {data.name}
                </span>
              ) : data.type === "page" ? (
                <Link
                  to={data.link}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 text-orange-500 font-semibold text-lg"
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
                  className="block py-2 text-orange-500 font-bold text-lg cursor-pointer"
                >
                  {data.name}
                </ScrollLink>
              )}
            </li>
          ))}

          {/* Dropdown inside mobile */}
          <li>
            <details className="w-full">
              <summary className="cursor-pointer flex items-center gap-1 py-2 text-orange-500 font-bold text-lg">
                Trending Products <FaCaretDown />
              </summary>
              <ul className="pl-4 mt-2 space-y-2">
                {DropdownLinks.map((data) =>
                  data.type === "section" ? (
                    <li key={data.id}>
                      <ScrollLink
                        to={normalize(data.link)}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        onClick={() => setMenuOpen(false)}
                        className="block text-orange-600 hover:bg-orange-600 hover:text-white p-2 rounded-md"
                      >
                        {data.name}
                      </ScrollLink>
                    </li>
                  ) : (
                    <li key={data.id}>
                      <Link
                        to={data.link}
                        onClick={() => setMenuOpen(false)}
                        className="block text-orange-600 hover:bg-orange-600 hover:text-white p-2 rounded-md"
                      >
                        {data.name}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </details>
          </li>
        </ul>

        {/* Mobile Search */}
        <div className="px-4 mt-4">
          <input
            type="text"
            placeholder="Search"
            className="w-full rounded-full border border-orange-300 text-orange-600 font-bold px-4 py-2 focus:outline-none"
          />
        </div>
      </div>

      {/* === Cart Drawer (Right Side) === */}
      {cartOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setCartOpen(false)}
          ></div>

          {/* Drawer */}
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-bold text-orange-600">Your Cart</h3>
              <button
                onClick={() => setCartOpen(false)}
                className="text-orange-600"
              >
                <FaTimes size={20} />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="p-4 text-gray-500">Cart is empty</p>
            ) : (
              <>
                <ul className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between items-center border-b pb-2"
                    >
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-sm text-gray-500">
                          Color: {item.color}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <button
                            className="px-2 py-1 bg-orange-500 text-white rounded-full"
                            onClick={() => decreaseQty(item.id)}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="px-2 py-1 bg-orange-500 text-white rounded-full"
                            onClick={() => increaseQty(item.id)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ₦{formatNaira(item.price * item.quantity)}
                        </p>
                        <button
                          className="text-red-500 text-sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="p-4 border-t">
                  <div className="flex justify-between font-bold text-lg text-orange-600 mb-3">
                    <span>Total:</span>
                    <span>₦{formatNaira(total)}</span>
                  </div>
                  <button className="w-full bg-orange-500 text-white font-bold py-2 rounded-lg hover:bg-orange-600">
                    Pay Now
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default Navbar;
