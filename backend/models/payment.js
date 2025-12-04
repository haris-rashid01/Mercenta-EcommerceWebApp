import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sessionId: { type: String, required: true }, 
    paymentType: { type: String, enum: ["one-time", "subscription"], required: true },
    priceId: { type: String }, 
    amount: { type: Number }, 
    status: { type: String, default: "pending" }, 
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
