import express from "express";
import Stripe from "stripe";
import Payment from "../models/payment.js";
import { verifyUser } from "../middleware/middleware.js";

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/create-checkout-session", verifyUser, async (req, res) => {
  const { products, subtotal, shipping, total } = req.body;

  const lineItems = products.map((product) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: product.name,
        images: [product.image],
      },
      unit_amount: product.price * 100,
    },
    quantity: product.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    success_url: "http://localhost:3000/success",
    cancel_url: "http://localhost:3000/cancel",
    metadata: { userId: req.user._id.toString() },
  });

  await new Payment({
    userId: req.user._id,
    sessionId: session.id,
    paymentType: "one-time",
    amount: total,
    status: "pending",
  }).save();

  res.json({ id: session.id });
});

router.post("/subscription", verifyUser, async (req, res) => {
  try {
    // const userId = req.user._id || req.user.id;

    const { priceId } = req.body;
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: "http://localhost:3000/success",
      cancel_url: "http://localhost:3000/cancel",
      metadata: { userId: req.user._id.toString() },
    });

    await new Payment({
      userId: req.user._id,
      sessionId: session.id,
      paymentType: "subscription",
      status: "pending",
    }).save();

    res.json({ url: session.url });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to create subscription" });
  }
});

router.get("/payments", verifyUser, async (req, res) => {
  try {
    if (req.user.role !== "admin" && req.user.role !== "subadmin") {
      return res.status(403).json({ msg: "Access denied" });
    }

    const payments = await Payment.find()
      .populate("userId", "name email") 
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (error) {
    console.error("Fetch payments failed:", error);
    res.status(500).json({ msg: "Failed to fetch payments" });
  }
});


export default router;
