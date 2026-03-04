import React from 'react'
import { motion } from "framer-motion";
import { FaShieldAlt, FaLock, FaUserSecret, FaDatabase } from "react-icons/fa";


const Privacy = () => {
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
            Privacy Policy
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Your privacy matters. This policy explains how GenPixor.ai collects,
            uses, and protects your data.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaUserSecret className="text-indigo-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              Information We Collect
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We collect basic information like your email, account data, and
              AI prompts to improve your experience and generate websites.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaDatabase className="text-purple-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              How We Use Data
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Your data is used to generate AI websites, enhance features,
              improve performance, and provide customer support.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaShieldAlt className="text-pink-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              Data Protection
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We use encryption, secure servers, and industry standards to keep
              your data safe from unauthorized access.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <FaLock className="text-cyan-400 text-xl mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">
              Third-Party Sharing
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We never sell your personal data. Limited data may be shared with
              trusted services like payment providers for functionality.
            </p>
          </motion.div>
        </div>

        {/* Full Policy Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-14 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl"
        >
          <h3 className="text-xl font-semibold text-white mb-4">
            Additional Information
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            By using GenPixor.ai, you agree to this privacy policy. We may update
            this policy periodically. Continued use of the platform indicates
            acceptance of any updates.
          </p>

          <p className="text-sm text-zinc-400 leading-relaxed">
            If you have questions about this policy, contact us at{" "}
            <span className="text-white">support@Fixor.ai</span>.
          </p>
        </motion.div>

        {/* Footer Note */}
        <p className="text-center text-xs text-zinc-500 mt-10">
          Last updated: {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}

export default Privacy
