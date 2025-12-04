"use client"

import { useContext, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"
import { LazyLoadImage } from "react-lazy-load-image-component"
import { useDispatch, useSelector } from "react-redux"

// Slices, Contexts, and Components
import { logout } from "../Slices/authSlice"
import { ProductContext } from "../context/productContext"
import { GlobalFunctionContext } from "../context/functionsContext"
import { ThemeContext } from "../context/themeContext"
import Navbar from "../components/navbar"
import Myfooter from "../components/footer"
import MyMap from "../components/map"

// Icons
import { FiSearch, FiArrowUp, FiShoppingCart, FiStar } from "react-icons/fi"

function Main() {
  const { products, setProducts, loading, setLoading } = useContext(ProductContext)
  const { token } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [search, setSearch] = useState("")
  const { setSelectedProduct } = useContext(ProductContext)
  const { theme } = useContext(ThemeContext)

  const { navBarRef, handleLogin, handleSignUp, handleAbout, scrollToContact, scrollToUp, contactRef } =
    useContext(GlobalFunctionContext)

  useEffect(() => {
    if (!token) return
    try {
      const decoded = jwtDecode(token)
      if (!decoded.exp) return
      const expiryTime = decoded.exp * 1000
      const currentTime = Date.now()
      if (expiryTime <= currentTime) {
        dispatch(logout())
        navigate("/")
        return
      }
      const timeout = setTimeout(() => {
        dispatch(logout())
        navigate("/")
      }, expiryTime - currentTime)
      return () => clearTimeout(timeout)
    } catch (err) {
      console.error("Invalid token:", err)
      dispatch(logout())
      navigate("/")
    }
  }, [token, dispatch, navigate])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products", {
          credentials: "include",
        })
        const data = await res.json()
        setProducts(data)
        setLoading(false)
      } catch (err) {
        console.error("Failed to fetch products", err)
        setLoading(false)
      }
    }
    fetchData()
  }, [setProducts, setLoading])

  const filteredProducts = useMemo(() => {
    if (!products) return []
    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()),
    )
  }, [search, products])

  const handleProducts = (item) => {
    setSelectedProduct(item)
    navigate("/productPage")
  }

  return (
    <div
      style={{ background: theme.background, color: theme.text }}
      className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800"
    >
      <Navbar
        navRef={navBarRef}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        onAbout={handleAbout}
        onContact={scrollToContact}
      />

      {/* Main Content Area */}
      <main className="w-full flex-grow">
        {/* Hero Section with Search */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2">Discover Our Collection</h1>
              <p className="text-slate-300 text-lg">Explore premium products curated just for you</p>
            </div>

            <div className="relative max-w-2xl">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="search"
                className="w-full rounded-xl border-0 py-3.5 pl-12 pr-4 text-slate-900 placeholder-slate-500 shadow-lg focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-800 outline-none transition-all text-base"
                placeholder="Search products by name or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Featured Products</h2>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} available
              </p>
            </div>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex justify-center items-center h-96">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Loading products...</p>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex justify-center items-center h-96">
              <div className="text-center">
                <FiShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 dark:text-slate-400 text-lg font-medium">No products found</p>
                <p className="text-slate-500 dark:text-slate-500 mt-1">Try adjusting your search criteria</p>
              </div>
            </div>
          ) : (
            /* Modern product grid with enhanced card design */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {filteredProducts.map((item) => (
                <div
                  key={item._id || item.id}
                  onClick={() => handleProducts(item)}
                  className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 dark:border-slate-700"
                >
                  {/* Product Image Container */}
                  <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-700 aspect-square">
                    <LazyLoadImage
                      className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                      src={item.image}
                      alt={item.name}
                    />
                    <div className="absolute top-3 right-3 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {item.category}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-indigo-600 transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-1 mt-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <FiStar key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">(128)</span>
                      </div>
                    </div>

                    {/* Price and CTA */}
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                          PKR {item.price.toLocaleString()}
                        </p>
                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-colors">
                          <FiShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Map Section */}
      <div className="w-full bg-slate-50 dark:bg-slate-900 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MyMap />
        </div>
      </div>

      <Myfooter ref={contactRef} />

      <button
        onClick={scrollToUp}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-40"
        aria-label="Scroll to top"
      >
        <FiArrowUp size={24} />
      </button>
    </div>
  )
}

export default Main
