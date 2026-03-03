import axios from "axios";
import { ArrowLeft, Rocket, Share2, Clock3, Check } from "lucide-react";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { HiSparkles } from "react-icons/hi2";
import { FaUserCircle } from "react-icons/fa";
import { useEffect } from "react";
import { serverUrl } from "../App";
import { useState } from "react";
import { FaGlobe, FaExclamationTriangle } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FiPlus } from "react-icons/fi";

function Dashboard() {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [website, setWebsite] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const handleDeploy = async (id) => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/website/deploy/${id}`, // ✅ slash added
        { withCredentials: true },
      );

      window.open(result.data.url, "_blank");
      setWebsite((prev) =>
        prev.map((w) =>
          w._id === id
            ? { ...w, deployed: true, deployedUrl: result.data.url }
            : w,
        ),
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const handleGetAllWebsites = async () => {
      setLoading(true);
      try {
        const result = await axios.get(`${serverUrl}/api/website/get-all`, {
          withCredentials: true,
        });
        setWebsite(result.data || []);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError(error.response.data.message);
        setLoading(false);
      }
    };
    handleGetAllWebsites();
  }, []);

  const handleCopy = async (site) => {
    const link =
      site?.deployedUrl || site?.deployedURL || site?.deployUrl || site?.url;

    if (!link) {
      console.error("No deployed URL found", site);
      alert("Link not available");
      return;
    }

    await navigator.clipboard.writeText(link);
    setCopiedId(site._id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-lg hover:bg-white/10 transition"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
            </button>
            <h1 className="text-lg font-semibold">Dashboard</h1>
          </div>
           <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 px-5 py-3 bg-white text-black font-semibold rounded-xl shadow-sm transition-all duration-300"
      onClick={() => navigate("/generate")}
    >
      <FiPlus className="text-lg" />
      New Website
    </motion.button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="text-sm font-medium tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 animate-pulse mb-1 drop-shadow">
            👋 Welcome Back
          </p>

          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]">
            {userData.name}
          </h1>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="mt-24 flex flex-col items-center justify-center gap-4 text-zinc-300">
            <AiOutlineLoading3Quarters className="text-4xl animate-spin text-cyan-400" />
            <p className="text-lg font-medium tracking-wide">
              Loading Your Websites...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="mt-24 flex flex-col items-center justify-center gap-4">
            <FaExclamationTriangle className="text-4xl text-red-500 drop-shadow-lg" />
            <div className="bg-red-500/10 border border-red-500/30 px-6 py-3 rounded-xl backdrop-blur-md">
              <p className="text-red-400 font-medium text-center">{error}</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {website?.length == 0 && (
          <div className="mt-24 flex flex-col items-center justify-center gap-4 text-zinc-400">
            <div className="p-5 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg">
              <FaGlobe className="text-4xl text-indigo-400" />
            </div>
            <p className="text-lg font-medium tracking-wide">
              You have no websites
            </p>
            <p className="text-sm text-zinc-500">
              Create your first AI website to get started
            </p>
          </div>
        )}

        {!loading && !error && website?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {website.map((w, i) => {
              const copied = copiedId === w._id;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -6 }}
                  onClick={() => navigate(`/editor/${w._id}`)}
                  className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition flex flex-col"
                >
                  <div className="relative h-40 bg-black cursor-pointer">
                    <iframe
                      srcDoc={w.latestCode}
                      className="absolute inset-0 w-[140%] h-[140%] scale-[0.72] origin-top-left pointer-events-none bg-white "
                    />
                    <div className="absolute insert-0 bg-black/30" />
                  </div>

                  <div
                    className="p-5 flex flex-col gap-4 flex-1 rounded-2xl 
                  bg-gradient-to-br from-[#0f0f12] via-[#14141a] to-[#0f0f12] 
                  border border-white/10 backdrop-blur-xl shadow-lg hover:shadow-indigo-500/10 transition-all duration-300"
                  >
                    {/* Title */}
                    <h3
                      className="text-base font-semibold line-clamp-2 
                text-white tracking-wide"
                    >
                      {w.title}
                    </h3>

                    {/* Last Updated */}
                    <p className="text-xs text-zinc-400 flex items-center gap-2">
                      <Clock3 size={14} className="text-indigo-400" />
                      Last Updated{" "}
                      {w?.updatedAt
                        ? new Date(w.updatedAt).toLocaleString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                          })
                        : "N/A"}
                    </p>

                    {/* Button Section */}
                    {!w.deployed ? (
                      <button
                        className="mt-auto flex items-center justify-center gap-2 px-4 py-2 
                      rounded-xl text-sm font-semibold 
                      bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                      hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/30
                      transition-all duration-300 active:scale-95"
                        onClick={() => handleDeploy(w._id)}
                      >
                        <Rocket size={18} />
                        Deploy
                      </button>
                    ) : (
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation(); // 🔥 navigation stop
                          e.preventDefault(); // extra safety (if inside Link)
                          handleCopy(w);
                        }}
                        className={`mt-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
    ${
      copied
        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
        : "bg-white/10 hover:bg-white/20 border border-white/10"
    }
  `}
                      >
                        {copied ? (
                          <>
                            <Check size={14} />
                            Link Copied
                          </>
                        ) : (
                          <>
                            <Share2 size={18} className="text-indigo-400" />
                            Share Link
                          </>
                        )}
                      </motion.button>
                    )}
                </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
