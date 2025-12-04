import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../Slices/authSlice";
import { clearCart } from "../Slices/cartSlice";
import { ThemeContext } from "../context/themeContext";

// Icons for a much-improved UI
import { FiShoppingCart, FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";

const Navbar = ({ onLogin, onSignUp, onAbout, onContact, navRef }) => {
  const { theme, toggleTheme, isDark } = useContext(ThemeContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { isAuthenticated } = useSelector((state) => state.auth);
  // Get cart items to display a badge
  const cartItems = useSelector((state) => state.cart.items);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/");
  };
  
  // Combine navigation links into an array for easier mapping
  const navLinks = [
    { label: "Home", action: () => navigate("/Main") },
    { label: "Contact", action: onContact },
    { label: "About", action: onAbout },
  ];

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 shadow-md transition-colors duration-300 ${isDark ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand/Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
            <img className="h-8 w-8" src="/online-shop.png" alt="React Commerce" />
            <h3 className="ml-3 font-bold text-xl">Mercenta</h3>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button key={link.label} onClick={link.action} className="font-semibold hover:text-indigo-500 transition-colors">
                {link.label}
              </button>
            ))}
          </div>

          {/* Actions: Cart, Auth Buttons, Theme Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated && (
              <Link to="/CartScreen" className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <FiShoppingCart size={22} />
                {cartItems > 0 && (
                  <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </Link>
            )}
            
            {!isAuthenticated ? (
              <>
                <button onClick={onLogin} className="font-semibold px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  Login
                </button>
                <button onClick={onSignUp} className="font-semibold px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
                  Sign Up
                </button>
              </>
            ) : (
              <button onClick={handleLogout} className="font-semibold px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition-colors">
                Logout
              </button>
            )}

            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`md:hidden px-4 pt-2 pb-4 space-y-2 ${isDark ? "bg-gray-800" : "bg-white"}`}>
          {navLinks.map((link) => (
            <button key={link.label} onClick={link.action} className="block w-full text-left font-semibold py-2 px-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              {link.label}
            </button>
          ))}
          {/* Add actions to mobile menu as well */}
        </div>
      )}
    </nav>
  );
};

export default React.memo(Navbar);