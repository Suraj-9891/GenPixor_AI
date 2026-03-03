import { ArrowLeft } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { FiZap } from "react-icons/fi";
import { FaCoins } from "react-icons/fa";
import { FiTrendingUp } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import axios from "axios";
import  {serverUrl} from  "../App" 

const plans = [
  {
    key: "free",
    name: "Free",
    price: "₹0",
    credits: 100,
    description: "Perfect to explore GenPixor.ai",
    feature: [
      "AI website generation",
      "Responsive HTML output",
      "Basic animation",
    ],
    popular: false,
    button: "Get Started",
  },
  {
    key: "pro",
    name: "Pro",
    price: "₹499",
    credits: 500,
    description: "For serious creator & freelancers",
    feature: ["Everything in Free", "Faster generation", "Edit & regenerate"],
    popular: true,
    button: "Upgrade to Pro",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    price: "₹1499",
    credits: 1000,
    description: "For teams & power users",
    feature: [
      "Unlimited iterations",
      "Highest priority",
      "Team collaboration",
      "Dedicated support",
    ],
    popular: false,
    button: "Contact sales",
  },
];

function Pricing() {
  const navigate = useNavigate();

const handlePayment = async (plan) => {
  try {
    // ✅ Free plan
    if (plan.price === "₹0") {
      alert("Free plan activated 🎉");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    // ✅ Create Order
    const orderRes = await axios.post(
      `${serverUrl}/api/payment/create-order`,
      {
        amount: Number(plan.price.replace("₹", "")) * 100,
      },
      { withCredentials: true }
    );

    const order = orderRes.data;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: order.amount,
      currency: "INR",
      name: "GenPixor.ai",
      description: `${plan.name} Plan`,
      order_id: order.id,

      // ✅ Razorpay success handler
      handler: async function (response) {
        await axios.post(
          `${serverUrl}/api/payment/verify-payment`,
          {
            ...response,
            plan: plan.key,
            userId: user?._id,
          },
          { withCredentials: true }
        );

        alert("Payment Successful 🎉");
        window.location.reload();
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    console.log(err);
    alert("Payment failed ❌");
  }
};


  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-[-150px] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-200px] right-[-150px] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Back Button */}
        <motion.button
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-16 transition"
        >
          <ArrowLeft size={16} />
          Back
        </motion.button>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Choose Your Plan
          </h1>
          <p className="text-zinc-400 text-lg">
            Flexible pricing built for creators & businesses
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid lg:grid-cols-3 gap-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.key}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -12 }}
              className={`relative rounded-3xl p-10 backdrop-blur-xl border transition-all duration-500
              ${
                plan.popular
                  ? "border-indigo-500 bg-gradient-to-b from-indigo-500/20 to-purple-500/10 shadow-2xl shadow-indigo-500/20 scale-[1.05]"
                  : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-1 rounded-full text-xs font-medium shadow-lg flex items-center gap-1">
                  <FiZap size={14} />
                  Most Popular
                </div>
              )}

              {/* Plan Title */}
              <div className="relative text-center mb-5">
                {/* Glow background */}
                <div className="absolute inset-0 blur-2xl opacity-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"></div>

                {/* Title */}
                <h3 className="relative text-2xl font-semibold tracking-wide bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                  {plan.name}
                </h3>

                {/* Premium underline */}
                <div className="mt-2 flex justify-center">
                  <div className="h-[2px] w-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 opacity-70"></div>
                </div>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                {/* Price with subtle glow */}
                <div className="relative inline-block">
                  <span className="absolute inset-0 blur-xl opacity-40 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>

                  <span className="relative text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    {plan.price}
                  </span>
                </div>

                {/* Credits with modern badge */}
                <div className="mt-3 flex items-center justify-center gap-2">
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-zinc-300 text-xs font-medium">
                    <FaCoins className="text-yellow-400 text-sm" />
                    {plan.credits} Credits
                  </span>

                  {/* Optional subtle growth icon (visual enhancement only) */}
                  <FiTrendingUp className="text-indigo-400 text-sm opacity-70" />
                </div>
              </div>

              {/* Description */}
              <p className="text-zinc-400 text-sm text-center mb-8">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.feature.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-zinc-300 text-sm"
                  >
                    <FaCheckCircle className="text-indigo-500 text-base" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                onClick={() => handlePayment(plan)} // ✅ YAHI ADD KARNA HAI
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.03 }}
                className={`relative group w-full py-3 rounded-xl font-medium transition-all overflow-hidden
  ${
    plan.popular
      ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-xl shadow-indigo-500/20"
      : "bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md"
  }`}
              >
                {/* Animated gradient border */}
                {plan.popular && (
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 blur-md"></div>
                )}

                {/* Content */}
                <div className="relative flex items-center justify-center gap-2">
                  {/* Icon Left */}
                  {plan.popular ? (
                    <HiSparkles className="text-lg" />
                  ) : (
                    <FiArrowRight className="text-lg opacity-80 group-hover:translate-x-1 transition" />
                  )}

                  {/* Button Text */}
                  <span>{plan.button}</span>

                  {/* Arrow animation */}
                  <FiArrowRight className="text-sm opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition" />
                </div>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Pricing;
