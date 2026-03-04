import React from 'react'
import { ShieldCheck, FileText, AlertTriangle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

function Term() {
   return (
    <div className="min-h-screen bg-black text-zinc-300 px-6 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm mb-4">
            <Sparkles size={16} /> Legal
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">
            Terms & Conditions
          </h1>
          <p className="text-zinc-400 text-sm">
            Last updated: 2026
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-white/5 border border-white/10 p-8 md:p-10 space-y-8 backdrop-blur-xl"
        >
          {/* Section */}
          <Section
            icon={<FileText size={18} />}
            title="Acceptance of Terms"
            content="By accessing or using GenPixor.ai, you agree to be bound by these Terms. If you do not agree, please do not use our services."
          />

          <Section
            icon={<Sparkles size={18} />}
            title="Use of Service"
            content="GenPixor.ai allows users to generate websites using AI. You agree to use the platform responsibly and not generate harmful, illegal, or abusive content."
          />

          <Section
            icon={<ShieldCheck size={18} />}
            title="Account & Credits"
            content="Some features require credits or paid plans. Credits are non-transferable and non-refundable unless required by law."
          />

          <Section
            icon={<AlertTriangle size={18} />}
            title="Limitations of Liability"
            content="We are not liable for any damages, data loss, or business interruptions caused by generated websites or platform downtime."
          />

          <Section
            icon={<ShieldCheck size={18} />}
            title="Intellectual Property"
            content="You retain ownership of content you create. However, GenPixor.ai may use anonymized data to improve AI models."
          />

          <Section
            icon={<FileText size={18} />}
            title="Changes to Terms"
            content="We may update these Terms at any time. Continued use of the platform means you accept the updated Terms."
          />

          {/* Footer Note */}
          <div className="pt-6 border-t border-white/10 text-sm text-zinc-500">
            If you have any questions regarding these Terms, contact us at{" "}
            <span className="text-white">support@genpixor.ai</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* Reusable Section */
function Section({ icon, title, content }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 text-white/70">{icon}</div>
      <div>
        <h3 className="text-white font-semibold mb-1">{title}</h3>
        <p className="text-sm text-zinc-400 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}

export default Term
