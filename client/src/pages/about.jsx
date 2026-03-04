import React from 'react'
import { motion } from "framer-motion";
import { Sparkles, Rocket, Shield, Cpu } from "lucide-react";

function About() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 px-6 py-20 overflow-hidden">
      
      {/* 🌌 Background Glow */}
      <div className="absolute inset-0 -z-10 flex justify-center">
        <div className="w-[700px] h-[300px] bg-purple-500/20 blur-[140px] rounded-full"></div>
      </div>

      {/* Container */}
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
            About:    <span
                  className="  text-xxl font-bold tracking-wide
          bg-gradient-to-r from-white via-indigo-300 to-purple-400
          bg-clip-text text-transparent"
                >
                  GenPixor.ai
                </span>
          </h1>
        

          <p className="text-zinc-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            GenPixor.ai is a next-generation AI website builder designed to help creators,
            startups, and businesses launch stunning websites instantly without writing code.
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-14 shadow-[0_0_80px_rgba(255,255,255,0.05)]"
        >
          {/* Glow border */}
          <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 blur-xl opacity-30"></div>

          <div className="relative space-y-6">
            <p className="text-zinc-400 leading-relaxed">
              We believe building a website should be simple, fast, and accessible to everyone.
              With GenPixor.ai, you can describe your idea in plain text and let AI generate a
              fully responsive, production-ready website within minutes.
            </p>

            <p className="text-zinc-400 leading-relaxed">
              Whether you're a developer, entrepreneur, freelancer, or student — our platform
              empowers you to turn ideas into real websites instantly using cutting-edge AI models.
            </p>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          
          {[
            {
              icon: Sparkles,
              title: "AI Powered",
              desc: "Generate full websites using advanced AI models."
            },
            {
              icon: Rocket,
              title: "Lightning Fast",
              desc: "Create modern websites in seconds, not days."
            },
            {
              icon: Shield,
              title: "Secure & Reliable",
              desc: "Built with performance and security in mind."
            },
            {
              icon: Cpu,
              title: "Future Ready",
              desc: "Constantly evolving with new AI innovations."
            }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-purple-500/30 transition"
              >
                <Icon className="text-purple-400 mb-3 group-hover:scale-110 transition" size={22} />
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-zinc-500 text-sm mt-14"
        >
          Our mission is to democratize website creation and empower the next generation of creators with AI.
        </motion.p>
      </div>
    </div>
  )
}

export default About
