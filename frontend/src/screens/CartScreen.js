"use client"
import Navbar from "../components/navbar"
import { useSelector, useDispatch } from "react-redux"
import { selectCart, addToCart, removeFromCart, decreaseQuantity, clearCart } from "../Slices/cartSlice"
import { useNavigate } from "react-router-dom"
import { loadStripe } from "@stripe/stripe-js"

function CartScreen() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cart = useSelector(selectCart) || []
  const { token, user } = useSelector((state) => state.auth) || {}

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shipping = cart.length > 0 ? 5 : 0
  const total = subtotal + shipping

  const handleCheckout = async () => {
    if (!user || !token) {
      alert("Please login to place an order!")
      return
    }

    const stripe = await loadStripe(
      "pk_test_51S2vdTL8C4rv3XTG2nGTLAE58kLYXk6sYbJWv5OdrF2Z1GRfw6r2DzY6U7ht2n6Lhv0Ozy8Fi2TughFiyEUmxJK200KdHjJMlU",
    )

    const response = await fetch(`http://localhost:5000/api/stripe/create-checkout-session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        products: cart,
        shipping,
        subtotal,
        total,
      }),
    })

    const session = await response.json()
    if (!response.ok) {
      alert(session?.message || "Failed to start checkout")
      return
    }

    const result = await stripe.redirectToCheckout({ sessionId: session.id })
    if (result.error) console.error(result.error)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />

      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-slate-900">Shopping Cart</h1>
          <p className="text-slate-600 mt-2">
            {cart.length} item{cart.length !== 1 ? "s" : ""} in your cart
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cart.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-xl text-slate-600 mb-6">Your cart is empty</p>
            <button
              onClick={() => navigate("/Main")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Header */}
                <div className="hidden md:grid grid-cols-5 gap-4 bg-slate-50 border-b border-slate-200 px-6 py-4 font-semibold text-slate-700">
                  <div className="col-span-2">Product</div>
                  <div className="text-center">Qty</div>
                  <div className="text-right">Price</div>
                  <div className="text-right">Total</div>
                </div>

                {/* Cart Items */}
                <div className="divide-y divide-slate-200">
                  {cart.map((item) => (
                    <div key={item._id} className="p-6 hover:bg-slate-50 transition">
                      <div className="md:hidden mb-4">
                        <h3 className="font-semibold text-slate-900">{item.name}</h3>
                        <p className="text-sm text-slate-600">{item.category}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                        {/* Product Info */}
                        <div className="col-span-2 hidden md:block">
                          <h3 className="font-semibold text-slate-900">{item.name}</h3>
                          <p className="text-sm text-slate-600">{item.category}</p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => dispatch(decreaseQuantity(item._id))}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-1 px-3 rounded transition"
                          >
                            −
                          </button>
                          <span className="font-semibold text-slate-900 w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => dispatch(addToCart(item))}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-1 px-3 rounded transition"
                          >
                            +
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right hidden md:block">
                          <p className="font-semibold text-slate-900">PKR {item.price.toFixed(2)}</p>
                        </div>

                        {/* Total */}
                        <div className="text-right">
                          <p className="font-bold text-slate-900">PKR {(item.price * item.quantity).toFixed(2)}</p>
                        </div>

                        {/* Remove Button */}
                        <div className="col-span-1 md:col-span-5 flex justify-end">
                          <button
                            onClick={() => dispatch(removeFromCart(item._id))}
                            className="text-red-600 hover:text-red-700 font-semibold text-sm transition"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>

                {/* Coupon Section */}
                <div className="mb-6">
                  <label htmlFor="coupon" className="block text-sm font-medium text-slate-700 mb-2">
                    Coupon Code
                  </label>
                  <input
                    id="coupon"
                    placeholder="Enter coupon code"
                    type="text"
                    name="coupon"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                {/* Summary Details */}
                <div className="space-y-3 mb-6 pb-6 border-b border-slate-200">
                  <div className="flex justify-between text-slate-700">
                    <span>Subtotal</span>
                    <span className="font-semibold">PKR {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Shipping</span>
                    <span className="font-semibold">PKR {shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-slate-900">
                    <span>Total</span>
                    <span className="text-blue-600">PKR {total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
                  >
                    Checkout
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/subscription")}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
                  >
                    Subscribe Monthly
                  </button>

                  <button
                    type="button"
                    onClick={() => dispatch(clearCart())}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
                  >
                    Clear Cart
                  </button>
                </div>

                <button
                  onClick={() => navigate("/Main")}
                  className="w-full mt-4 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CartScreen
