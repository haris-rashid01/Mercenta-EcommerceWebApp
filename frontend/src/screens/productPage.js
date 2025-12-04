"use client"

import { useContext } from "react"
import "../App.css"
import Myfooter from "../components/footer"
import Navbar from "../components/navbar"
import { LazyLoadImage } from "react-lazy-load-image-component"
import CustomButton from "../components/button"
import { ProductContext } from "../context/productContext"
import { GlobalFunctionContext } from "../context/functionsContext"
import { ThemeContext } from "../context/themeContext"
import { useDispatch } from "react-redux"
import { addToCart } from "../Slices/cartSlice"
import { useNavigate } from "react-router-dom"

function ProductPage() {
  const { selectedProduct: product } = useContext(ProductContext)
  const { navBarRef, handleLogin, handleSignUp, handleAbout, scrollToContact } = useContext(GlobalFunctionContext)
  const { theme } = useContext(ThemeContext)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleCart = () => {
    console.log(product)
    dispatch(addToCart(product))
    navigate("/CartScreen")
  }

  return (
    <div style={{ background: theme.background, color: theme.text }} className="min-h-screen flex flex-col">
      <Navbar
        navRef={navBarRef}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        onAbout={handleAbout}
        onContact={scrollToContact}
      />

      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image Section */}
          <div className="flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-8 shadow-lg">
            <LazyLoadImage
              className="max-w-full h-auto object-contain rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              style={{ maxHeight: "500px", maxWidth: "100%" }}
              src={product.image}
              alt={product.name}
            />
          </div>

          {/* Product Information Section */}
          <div className="flex flex-col justify-center space-y-6">
            {/* Category Badge */}
            <div className="inline-flex w-fit">
              <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold uppercase tracking-wide">
                {product.category}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              {product.name}
            </h1>

            {/* Price Section */}
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-bold text-gray-900 dark:text-white">
                PKR {product.price.toLocaleString()}
              </span>
              <span className="text-lg text-gray-500 dark:text-gray-400">USD</span>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-200 dark:bg-gray-700"></div>

            {/* Description */}
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{product.description}</p>

            {/* Add to Cart Button */}
            <div className="pt-4">
              <CustomButton
                onClick={handleCart}
                label="Add to Cart"
                className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              />
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Availability</p>
                <p className="font-semibold text-gray-900 dark:text-white">In Stock</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Shipping</p>
                <p className="font-semibold text-gray-900 dark:text-white">Free Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Myfooter />
    </div>
  )
}

export default ProductPage
