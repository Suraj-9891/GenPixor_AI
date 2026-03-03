import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { serverUrl } from "../App";
import { useState } from "react";
import { Code2, MessageSquare, Monitor, Rocket, Send, X } from "lucide-react";
import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import Editor from "@monaco-editor/react";
import { FaSpinner } from "react-icons/fa";

function WebsiteEditor() {
  const { id } = useParams();
  const [website, setWebsite] = useState(null);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState(" ");
  const iframeRef = useRef(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [thinkingIndex, setThinkingIndex] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const thinkingSteps = [
    "Understanding your request...",
    "Planning layout changes...",
    "Improving responsiveness...",
    "Applying animations...",
    "Finalizing update...",
  ];

  const handleUpdate = async () => {
    if (!prompt) return;
    setUpdateLoading(true);
    const text = prompt;
    setPrompt("");
    setMessages((m) => [...m, { role: "user", content: prompt }]);
    try {
      const result = await axios.post(
        `${serverUrl}/api/website/update/${id}`,
        { prompt: text },
        { withCredentials: true },
      );
      console.log(result);
      setUpdateLoading(false);
      setMessages((m) => [...m, { role: "ai", content: result.data.message }]);
      setCode(result.data.code);
    } catch (error) {
      setUpdateLoading(false);
      console.log(error);
    }
  };

  const handleDeploy = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/website/deploy/${website._id}`, // ✅ slash added
        { withCredentials: true },
      );

      window.open(result.data.url, "_blank");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!updateLoading) return;
    const i = setInterval(() => {
      setThinkingIndex((i) => (i + 1) % thinkingSteps.length);
    }, 1200);
    return () => clearInterval(i);
  }, [updateLoading]);

  useEffect(() => {
    const handleGetWebsite = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/website/get-by-id/${id}`,
          { withCredentials: true },
        );
        setWebsite(result.data);
        setCode(result.data.latestCode);
        setMessages(result.data.conversation);
        // console.log(result)
      } catch (error) {
        console.log(result);
        setError(error.response.data.message);
      }
    };
    handleGetWebsite();
  }, [id]);

  useEffect(() => {
    if (!iframeRef.current || !code) return;
    const blob = new Blob([code], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    iframeRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [code]);

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-red-400">
        {error}
      </div>
    );
  }
  if (!website) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-black">
        {/* Spinner Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="text-red-500 text-6xl mb-4"
        >
          <FaSpinner />
        </motion.div>

        {/* Loading Text */}
        <motion.p
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-red-400 text-xl font-semibold tracking-wide"
        >
          Loading...
        </motion.p>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex bg-black text-white overflow-hidden">
      <aside className="hidden lg:flex w-[380px] flex-col border-r border-white/10 bg-black/80 ">
        <Header />
        <>
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] ${
                  m.role === "user" ? "ml-auto" : "mr-auto"
                }`}
              >
                <div
                  className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role == "user"
                      ? "bg-white text-black"
                      : "bg-white/5 border border-white/10 text-zinc-200"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {updateLoading && (
              <div className="max-w-[85%] mr-auto">
                <div className="px-4 py-2.5 rounded-2xl text-xs bg-white/5 border border-white/10 text-zinc-400 italic">
                  {thinkingSteps[thinkingIndex]}
                </div>
              </div>
            )}
          </div>
          <div className="p-3 border-t border-white/10">
            <div className="flex gap-2">
              <input
                placeholder="Describe Changes..."
                className="flex-1 resize-none rounded-2xl px-4 py-3
             bg-white/20 border border-white/30 text-sm text-white
             placeholder-white placeholder-opacity-100
             outline-none focus:bg-white/30 focus:border-purple-500 transition-all duration-300"
                onChange={(e) => setPrompt(e.target.value)}
                value={prompt}
              />
              <button
                className="px-4 py-3 rounded-2xl bg-white text-black"
                disabled={updateLoading}
                onClick={handleUpdate}
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </>
      </aside>

      <div className="flex-1 flex flex-col">
        <div className="h-14 px-4 flex justify-between items-center border-b border-white/10 bg-black/80">
          <span
            className="
    inline-flex items-center gap-2
    px-3 py-1.5
    text-xs font-medium tracking-wide
    text-emerald-400
    bg-emerald-500/10
    border border-emerald-400/20
    rounded-full
    backdrop-blur-md
    transition-all duration-300
    hover:bg-emerald-500/20
    hover:border-emerald-400/40
    hover:shadow-[0_0_12px_rgba(16,185,129,0.4)]
  "
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Live Preview
          </span>
          <div className="flex gap-2">
            {website.deployed ? (
              ""
            ) : (
              <button
                className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-linear-to-r from-indigo-500 
        to-purple-500 text-sm font-semibold hover:scale-105 transition "
                onClick={handleDeploy}
              >
                <Rocket size={14} /> Deploy
              </button>
            )}

            {/* Chat */}
            <button
              className="
    group relative p-2 lg:hidden
    rounded-lg
    text-zinc-400 hover:text-white
    hover:bg-white/10
    border border-transparent hover:border-white/15
    backdrop-blur-md
    transition-all duration-200
    active:scale-90
  "
              onClick={() => setShowChat(true)}
            >
              <MessageSquare
                size={18}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>

            {/* Code */}
            <button
              className="
    group relative p-2
    rounded-lg
    text-zinc-400 hover:text-white
    hover:bg-white/10
    border border-transparent hover:border-white/15
    backdrop-blur-md
    transition-all duration-200
    active:scale-90
  "
              onClick={() => setShowCode(true)}
            >
              <Code2
                size={18}
                className="transition-transform duration-200 group-hover:scale-110"
              />
            </button>

            {/* Preview */}
            <button
              className="
    group relative p-2
    rounded-lg
    text-zinc-400 hover:text-white
    hover:bg-white/10
    border border-transparent hover:border-white/15
    backdrop-blur-md
    transition-all duration-200
    active:scale-90
  "
              onClick={() => setShowFullPreview(true)}
            >
              <Monitor
                size={18}
                className="transition-transform duration-200 group-hover:scale-110"
              />
            </button>
          </div>
        </div>
        <iframe
          ref={iframeRef}
          sandbox="allow-scripts allow-same-origin allow-forms"
          className="flex-1 w-full bg-white"
        />
      </div>

      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="fixed inset-0 z-[#9999] bg-black flex flex-col"
          >
            <Header onclose={() => setShowChat(false)} />
            <>
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] ${
                      m.role === "user" ? "ml-auto" : "mr-auto"
                    }`}
                  >
                    <div
                      className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        m.role == "user"
                          ? "bg-white text-black"
                          : "bg-white/5 border border-white/10 text-zinc-200"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                ))}

                {updateLoading && (
                  <div className="max-w-[85%] mr-auto">
                    <div className="px-4 py-2.5 rounded-2xl text-xs bg-white/5 border border-white/10 text-zinc-400 italic">
                      {thinkingSteps[thinkingIndex]}
                    </div>
                  </div>
                )}
              </div>
              <div className="p-3 border-t border-white/10">
                <div className="flex gap-2">
                  <input
                    placeholder="Describe Changes..."
                    className="flex-1 resize-none rounded-2xl px-4 py-3 bg-white/5 border border-white/10 text-sm outline-none "
                    onChange={(e) => setPrompt(e.target.value)}
                    value={prompt}
                  ></input>
                  <button
                    className="px-4 py-3 rounded-2xl bg-white text-black"
                    disabled={updateLoading}
                    onClick={handleUpdate}
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCode && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed inset-y-0 right-0 w-full lg:w-[45%] z-[9999] bg-[#1e1e1e] flex flex-col"
          >
            <div className="h-12 px-4 flex justify-between items-center border-b border-white/10 bg-[#1e1e1e] ">
              <span className="text-sm font-medium">index.html</span>
              <button onClick={() => setShowCode(false)}>
                <X size={18} />
              </button>
            </div>
            <Editor
              theme="vs-dark"
              value={code}
              language="html"
              onChange={(v) => setCode(v)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFullPreview && (
          <motion.div className="fixed inset-0 z-[9999] bg-black">
            <iframe
              sandbox="allow-scripts allow-same-origin allow-forms"
              className="w-full h-full bg-white"
              srcDoc={code}
            />
            <button
              onClick={() => setShowFullPreview(false)}
              className="absolute top-4 right-4 p-2 bg-black/70 rounded-lg"
            >
              <X />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  function Header({ onclose, website }) {
    return (
      <div className="h-14 px-4 flex items-center justify-between border-b border-white/10">
        <span className="font-semibold truncate">{website?.title}</span>

        {onclose && (
          <button onClick={onclose}>
            <X size={18} color="white" />
          </button>
        )}
      </div>
    );
  }
}

export default WebsiteEditor;
