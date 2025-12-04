import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import session from "express-session";
import dotenv from "dotenv";
import Stripe from "stripe";

import Payment from "./models/payment.js"; 
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/productRoutes.js";
import googleAuthRoutes from "./routes/googleAuth.js";
import githubAuthRoutes from "./routes/githubAuth.js";
import facebookAuthRoutes from "./routes/facebookAuth.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import stripeRoutes from "./routes/stripeRoutes.js";

dotenv.config();
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post(
  "/api/stripe/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    try {
      const sig = req.headers["stripe-signature"];
      const event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
      
      if (event.type === "checkout.session.completed") {
        const session = event.data.object;

        await Payment.findOneAndUpdate(
          { sessionId: session.id },
          {
            status: "paid",
            amount: session.amount_total / 100,
            paymentType:
              session.mode === "subscription" ? "subscription" : "one-time",
          },
          { new: true, upsert: true }
        );

        console.log("Payment updated");
      }

      res.json({ received: true });
    } catch (error) {
      console.error("Webhook Error:", error.message);
      res.status(400).send(`Webhook error: ${error.message}`);
    }
  }
);

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(
  session({ secret: "mysecret", resave: false, saveUninitialized: true })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", googleAuthRoutes);
app.use("/api", githubAuthRoutes);
app.use("/api/auth", facebookAuthRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/stripe", stripeRoutes);

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

const port = 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
