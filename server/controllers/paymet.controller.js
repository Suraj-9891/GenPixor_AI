import crypto from "crypto";
import  razorpay  from "../config/razorpay.js";
import User from "../models/user.model.js";

// 🟢 Create Order
export const createOrder = async (req, res) => {
  const { amount } = req.body;

  const order = await razorpay.orders.create({
    amount,
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
  });

  res.json(order);
};

// 🟢 Verify Payment
export const verifyPayment = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    plan,
    userId,
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {

    if (plan === "pro") {
      await User.findByIdAndUpdate(userId, {
        plan: "pro",
        $inc: { credits: 500 },
      });
    }

    if (plan === "enterprise") {
      await User.findByIdAndUpdate(userId, {
        plan: "enterprise",
        $inc: { credits: 1000 },
      });
    }

    return res.json({ success: true });
  }

  res.status(400).json({ success: false });
};