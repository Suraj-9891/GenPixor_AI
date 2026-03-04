import { ArrowLeft } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, progress } from "motion/react";
import axios from "axios";
import { serverUrl } from "../App";
import { useEffect } from "react";
import { useRef } from "react";
import { Wand2, Loader2 } from "lucide-react"; // React icon

const PHASES = [
  "Analyzing your idea...",
  "Designing layout & structure...",
  "Writing HTML & CSS...",
  "Adding animation & intercation...",
  "final quality checks...",
];

function Generate() {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [error, setError] = useState("");
  const [remainingTime, setRemainingTime] = useState("--");

  const handleGenerateWebsite = async () => {
    if (!prompt?.trim()) {
      setError("Please enter a prompt");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setProgress(30);

      const { data } = await axios.post(
        `${serverUrl}/api/website/generate`,
        { prompt },
        { withCredentials: true },
      );

      console.log("Generate Response:", data);

      setProgress(100);

      // ✅ Safety check
      if (!data?.websiteId) {
        throw new Error("Invalid server response");
      }

      // Navigate after small delay (smooth UX)
      setTimeout(() => {
        navigate(`/editor/${data.websiteId}`);
      }, 300);
    } catch (error) {
      console.error("Generate Error:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      setError(message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!loading) {
      setPhaseIndex(0);
      setProgress(0);
      return;
    }

    let value = 0;
    let phase = 0;
    const interval = setInterval(() => {
      const increment =
        value < 20
          ? Math.random() * 1.5
          : value < 60
            ? Math.random() * 1.2
            : Math.random() * 0.6;
      value += increment;

      if (value >= 93) value = 93;

      phase = Math.min(
        Math.floor((value / 100) * PHASES.length),
        PHASES.length - 1,
      );

      setProgress(Math.floor(value));
      setPhaseIndex(phase);
    }, 1200);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#050505] via-[#0b0b0b] to-[#050505] text-white">
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-lg hover: bg-white/10 transition"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
              <span
                  className="  text-xl font-bold tracking-wide
          bg-gradient-to-r from-white via-indigo-300 to-purple-400
          bg-clip-text text-transparent"
                >
                  GenPixor.ai
                </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center mb-16 overflow-hidden"
        >
          {/* 🌌 Floating Particles */}
          <div className="absolute inset-0 -z-10">
            <span className="absolute top-10 left-1/4 w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
            <span className="absolute top-20 right-1/3 w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:1s]"></span>
            <span className="absolute bottom-16 left-1/3 w-2 h-2 bg-white/60 rounded-full animate-pulse [animation-delay:2s]"></span>
            <span className="absolute bottom-10 right-1/4 w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce [animation-delay:1.5s]"></span>
          </div>

          {/* Soft Glow Background */}
          <div className="absolute inset-0 -z-20 flex justify-center">
            <div className="w-[450px] h-[200px] bg-indigo-500/20 blur-[120px] rounded-full"></div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight tracking-tight text-white">
            Build Website with
            {/* 🔥 Animated Gradient Text */}
            <span
              className="
        block mt-2
        bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400
        bg-[length:200%_200%]
        animate-[gradientMove_6s_ease_infinite]
        bg-clip-text text-transparent
      "
            >
              Real AI Power
            </span>
          </h1>

          <p
            className="
      text-zinc-400 max-w-2xl mx-auto
      text-sm md:text-base leading-relaxed
      tracking-wide
    "
          >
            This process may take several minutes. genpixor.ai focuses on quality,
            not shortcuts.
          </p>

          {/* Gradient Animation Keyframes */}
          <style>
            {`
      @keyframes gradientMove {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
    `}
          </style>
        </motion.div>

        <div className="mb-14">
          {/* Heading */}
          <h1 className="text-lg font-semibold mb-3 text-white tracking-tight">
            Describe your website
          </h1>

          <div className="relative group">
            {/* Always Visible Highlight Border */}
            <div
              className="
      absolute -inset-[1.5px] rounded-3xl
      bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-pink-500/40
      opacity-70
      blur-sm
      transition duration-500
      group-hover:opacity-100
      group-focus-within:opacity-100
    "
            ></div>

            <textarea
              onChange={(e) => setPrompt(e.target.value)}
              value={prompt}
              placeholder="Describe your website in details..."
              className="
        relative w-full h-56 p-6 rounded-3xl
        bg-black/70 backdrop-blur-xl
        border border-white/15
        outline-none resize-none
        text-sm leading-relaxed text-zinc-200
        placeholder:text-zinc-400
        transition-all duration-300

        focus:border-purple-400/50
        focus:shadow-[0_0_35px_rgba(168,85,247,0.35)]
      "
            ></textarea>

            {/* Bottom Accent Line */}
            <div
              className="
      absolute bottom-0 left-8 right-8 h-[2px]
      bg-gradient-to-r from-transparent via-purple-400 to-transparent
      opacity-60
      group-focus-within:opacity-100
      transition
    "
            ></div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 backdrop-blur-md animate-fadeIn">
              {/* Icon */}
              <svg
                className="w-4 h-4 mt-[2px] text-red-400 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01M10.29 3.86l-7.4 12.8A2 2 0 004.63 20h14.74a2 2 0 001.74-3.04l-7.4-12.8a2 2 0 00-3.48 0z"
                />
              </svg>

              {/* Text */}
              <p className="text-sm text-red-300 leading-relaxed">{error}</p>
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleGenerateWebsite}
            className={`
      relative group flex items-center gap-3
      px-14 py-4 rounded-2xl font-semibold text-lg
      overflow-hidden transition-all duration-300

      ${
        prompt.trim() && !loading
          ? "text-white"
          : "bg-white/20 text-zinc-400 cursor-not-allowed"
      }
    `}
          >
            {/* 🌈 Midjourney Gradient Background */}
            {prompt.trim() && !loading && (
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
            )}

            {/* ✨ AI Shimmer Effect */}
            {prompt.trim() && !loading && (
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] animate-[shimmer_2.5s_linear_infinite]"></div>
              </div>
            )}

            {/* Content */}
            <span className="relative flex items-center gap-3">
              {/* Loading Spinner */}
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <Wand2
                  size={20}
                  className={`
            transition-transform duration-300
            ${prompt.trim() ? "group-hover:rotate-12 group-hover:scale-110" : ""}
          `}
                />
              )}

              {loading ? "Generating..." : "Generate Website"}
            </span>

            {/* Glow */}
            {prompt.trim() && !loading && (
              <div className="absolute inset-0 rounded-2xl blur-xl opacity-40 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 -z-10"></div>
            )}

            {/* Keyframes */}
            <style>
              {`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}
            </style>
          </motion.button>
        </div>

        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto mt-14 px-6 py-6 
                 bg-white/5 backdrop-blur-xl border border-white/10 
                 rounded-2xl shadow-2xl"
          >
            {/* Top Row */}
            <div className="flex justify-between items-center mb-3 text-xs">
              <span className="text-zinc-300 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                {PHASES?.[phaseIndex] || "Processing..."}
              </span>

              <span className="text-white font-semibold">{progress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="relative h-3 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 
                     bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.6 }}
              />

              {/* Glow */}
              <motion.div
                className="absolute inset-0 blur-lg opacity-40 
                     bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
                animate={{ width: `${progress}%` }}
              />
            </div>

            {/* Bottom Info */}
            <div className="flex justify-between mt-4 text-xs">
              <span className="text-zinc-400">Generating AI Website...</span>

              <span className="text-zinc-300">
                ⏳ Remaining:{" "}
                <span className="text-white font-semibold">
                  ~5-8
                  {/* {remainingTime} */}
                </span>
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Generate;
