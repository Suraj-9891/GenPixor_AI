import React from 'react'
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  return (
  <div className="min-h-screen bg-black text-zinc-300 px-6 py-20">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Have questions, feedback, or need help? Our team is here to support you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Email */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <FaEnvelope className="text-indigo-400 text-xl mb-3" />
              <h3 className="text-white font-semibold mb-1">Email Support</h3>
              <p className="text-sm text-zinc-400">support@genPixor.ai</p>
            </div>

            {/* Phone */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <FaPhoneAlt className="text-purple-400 text-xl mb-3" />
              <h3 className="text-white font-semibold mb-1">Phone</h3>
              <p className="text-sm text-zinc-400">+91 12345 67890</p>
            </div>

            {/* Location */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <FaMapMarkerAlt className="text-pink-400 text-xl mb-3" />
              <h3 className="text-white font-semibold mb-1">Location</h3>
              <p className="text-sm text-zinc-400">India (Remote-first team)</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-5"
          >
            <div>
              <label className="text-sm text-zinc-400">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="mt-2 w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 outline-none text-sm focus:border-white/30 transition"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="mt-2 w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 outline-none text-sm focus:border-white/30 transition"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">Message</label>
              <textarea
                rows={4}
                placeholder="Write your message..."
                className="mt-2 w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 outline-none text-sm resize-none focus:border-white/30 transition"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white 
              bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
              hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <FaPaperPlane size={14} />
              Send Message
            </button>
          </motion.form>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-sm text-zinc-500">
            We usually reply within 24 hours 🚀
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact
