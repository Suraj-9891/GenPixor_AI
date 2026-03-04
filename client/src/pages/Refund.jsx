import React from 'react'
import { motion } from "framer-motion";
import { FaUndoAlt, FaClock, FaExclamationCircle, FaHeadset } from "react-icons/fa";

function Refund() {
  return (
     <div className="min-h-screen bg-black text-zinc-300 px-6 py-20">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Refund Policy
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            We aim to provide a transparent and fair refund policy for all
            GenPixor.ai users.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Eligibility */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaUndoAlt className="text-indigo-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              Refund Eligibility
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Refunds may be issued if you face technical issues or billing
              errors. Requests must be submitted within 7 days of purchase.
            </p>
          </motion.div>

          {/* Time */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaClock className="text-purple-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              Processing Time
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Approved refunds are processed within 5–10 business days depending
              on your payment provider or bank.
            </p>
          </motion.div>

          {/* Non-refundable */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaExclamationCircle className="text-pink-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              Non-Refundable Cases
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Refunds may not be provided if services were fully delivered,
              misuse occurred, or policies were violated.
            </p>
          </motion.div>

          {/* Support */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaHeadset className="text-cyan-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              Contact Support
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              To request a refund, contact our support team with your payment
              details and reason for the request.
            </p>
          </motion.div>
        </div>

        {/* Full Policy */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-14 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl"
        >
          <h3 className="text-xl font-semibold text-white mb-4">
            Additional Terms
          </h3>

          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            By purchasing credits or subscriptions on GenPixor.ai, you agree to
            this refund policy. We reserve the right to approve or deny refund
            requests based on usage and eligibility.
          </p>

          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            Refunds will be issued using the original payment method whenever
            possible. Currency conversion and transaction fees may apply.
          </p>

          <p className="text-sm text-zinc-400 leading-relaxed">
            For assistance, contact us at{" "}
            <span className="text-white">support@genPixor.ai</span>.
          </p>
        </motion.div>

        {/* Footer */}
        <p className="text-center text-xs text-zinc-500 mt-10">
          Last updated: {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}

export default Refund
