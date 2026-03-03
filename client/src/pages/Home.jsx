import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LoginModal from "../components/LoginModal";
import { useDispatch, useSelector } from "react-redux";
import { Coins } from "lucide-react";
import { serverUrl } from "../App";
import { FiArrowRight } from "react-icons/fi";
import { FiDollarSign } from "react-icons/fi"; // Pricing relevant icon
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FaHeart, FaCode } from "react-icons/fa";
import { SiReact } from "react-icons/si";
import { Sparkles } from "lucide-react";
import { HiOutlineCubeTransparent } from "react-icons/hi2";
import { FaDollarSign } from "react-icons/fa"; // ya koi aur pricing icon

import {
  FaInfoCircle,
  FaFileContract,
  FaShieldAlt,
  FaUndoAlt,
  FaEnvelopeOpenText,
} from "react-icons/fa";
import {
  FaLinkedin,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { SiVisa, SiMastercard } from "react-icons/si";
import { MdPayment, MdSecurity } from "react-icons/md";
import {
  FaSignInAlt,
  FaCoins,
  FaTachometerAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import axios from "axios";
import { setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Home = () => {
  const highlights = [
    "AI Generated Code",
    "Fully Responsive Layouts",
    "Producation Ready Output",
  ];

  const [openLogin, setOpenLogin] = useState(false);

  const { userData } = useSelector((state) => state.user);
  const [openProfile, setOpenProfile] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isYearly, setIsYearly] = useState(false);

  const phrases = [
    "with AI",
    "Modern UI",
    "Luxury Design",
    "Motion Animation",
    "Premium Features",
  ];

  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    let typingSpeed = isDeleting ? 50 : 150; // Faster delete, slower type

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentPhrase.length) {
          // Wait before deleting
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
        if (displayedText.length - 1 === 0) {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentPhraseIndex, phrases]);

  const handleLogOut = async () => {
    console.log("logout click");
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      dispatch(setUserData(null));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#040404] text-white overflow-hidden">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            {/* Logo Box */}
            <div
              className="
    relative flex items-center justify-center
    w-11 h-11 rounded-xl
    bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600
    shadow-lg shadow-purple-500/30
    group-hover:scale-110 transition-all duration-300
    overflow-hidden
  "
            >
              <img
                src="/gp_logo.jpg"
                alt="GenPixor Logo"
                className="
      w-full h-full
      object-cover
      transition-transform duration-500
      group-hover:scale-110
    "
              />
            </div>

            {/* Brand Text */}
            <div>
              <h1
                className="
          text-xl font-bold tracking-wide
          bg-gradient-to-r from-white via-indigo-300 to-purple-400
          bg-clip-text text-transparent
        "
              >
                GenPixor<span className="text-purple-400">.ai</span>
              </h1>

              <p className="text-xs text-zinc-400 font-medium tracking-wide">
                AI Website Builder
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">
           <div
  className="
    hidden md:flex
    items-center justify-center
    px-4 py-2 md:px-5 md:py-2
    rounded-lg
    text-sm font-medium
    text-zinc-400 hover:text-white
    hover:bg-zinc-700/30
    cursor-pointer
    transition-all duration-300
    group
  "
  onClick={() => navigate("/pricing")}
>
  <FiDollarSign className="ml-2 w-4 h-4 text-zinc-400 group-hover:text-white transition-colors duration-300" />
  <span className="group-hover:underline">Pricing</span>
</div>
            {userData && (
              <div
                className=" hidden md:flex  items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border-white/10 text-sm cursor-pointer hover:bg-white/10 transition"
                onClick={() => navigate("/pricing")}
              >
                <Coins size={14} className="text-yellow-400" />
                <span className="text-zinc-300">Credits</span>
                <span>{userData.credits}</span>
                <span className="font-semibold">+</span>
              </div>
            )}

            {!userData ? (
              <button
                onClick={() => setOpenLogin(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full 
                    bg-gradient-to-r from-indigo-500 to-purple-600 
                    hover:from-indigo-600 hover:to-purple-700 
                    text-white text-sm font-medium shadow-lg 
                    transition-all duration-200 hover:scale-105"
              >
                <FaSignInAlt size={14} />
                Get Started
              </button>
            ) : (
              <div className="relative">
                {/* Avatar */}
                <img
                  src={
                    userData?.avatar ||
                    `https://ui-avatars.com/api/?name=${userData.name}`
                  }
                  className="w-11 h-11 rounded-full cursor-pointer ring-2 ring-white/20 
                hover:ring-indigo-400 transition"
                  referrerPolicy="no-referrer"
                  onClick={() => setOpenProfile(!openProfile)}
                />

                <AnimatePresence>
                  {openProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: -12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="absolute right-0 mt-4 w-72 z-50 
                      rounded-3xl overflow-hidden
                      
                      backdrop-blur-2xl 
                      bg-gradient-to-br from-zinc-900/80 via-zinc-800/80 to-zinc-900/80
                      border border-white/10
                      
                      shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
                    >
                      {/* User Info */}
                      <div
                        className="px-5 py-4 border-b border-white/10 
                        bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10"
                      >
                        <div className="relative px-5 py-4 border-b border-white/10 overflow-hidden group">
                          {/* Animated Gradient Background Glow */}
                          <div
                            className="absolute inset-0 opacity-70
    bg-[linear-gradient(120deg,rgba(99,102,241,0.15),rgba(168,85,247,0.15),rgba(236,72,153,0.15))]
    animate-pulse"
                          />

                          {/* Hover Shine Effect */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition duration-1000" />
                          </div>

                          <div className="relative flex items-center gap-3">
                            {/* Avatar with Moving Glow Border */}
                            <div className="relative">
                              {/* Animated Glow Ring */}
                              <div
                                className="absolute inset-0 rounded-full 
        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
        blur-md opacity-70 animate-spin-slow"
                              />

                              {/* Avatar */}
                              <div
                                className="relative w-11 h-11 rounded-full 
        flex items-center justify-center
        bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500
        text-white font-semibold text-sm
        shadow-[0_0_20px_rgba(168,85,247,0.6)]"
                              >
                                {userData.name?.charAt(0).toUpperCase()}
                              </div>

                              {/* Online Dot */}
                              <span
                                className="absolute bottom-0 right-0 w-3 h-3 
        bg-green-400 border-2 border-zinc-900 
        rounded-full shadow-lg"
                              />
                            </div>

                            {/* Text Info */}
                            <div className="flex flex-col leading-tight">
                              {/* Name Gradient Text */}
                              <p
                                className="text-sm font-semibold truncate 
        bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 
        bg-clip-text text-transparent tracking-wide"
                              >
                                {userData.name}
                              </p>

                              {/* Email Glass Badge */}
                              <p
                                className="text-[11px] mt-1 truncate 
        text-zinc-400 
        bg-white/5 px-2 py-[2px] rounded-md 
        border border-white/10 w-fit backdrop-blur-md"
                              >
                                {userData.email}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Credits */}
                      <button
                        className="md:hidden w-full px-5 py-3.5 
                        flex items-center justify-between 
                        text-sm transition-all duration-200
                        
                        hover:bg-white/5 hover:scale-[1.01] 
                        border-b border-white/10"
                        onClick={() => navigate("/pricing")}
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-yellow-400/10">
                            <FaCoins className="text-yellow-400" size={14} />
                          </div>
                          <span className="text-zinc-300">Credits</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-white font-medium">
                            {userData.credits}
                          </span>
                          <span className="text-green-400 font-bold text-lg leading-none">
                            +
                          </span>
                        </div>
                      </button>

                      {/* Dashboard */}
                      <button
                        className="w-full px-5 py-3.5 
                        flex items-center gap-3 
                        text-sm text-zinc-300
                        transition-all duration-200
                        
                        hover:bg-indigo-500/10 
                        hover:text-indigo-400
                        hover:scale-[1.01]"
                        onClick={() => navigate("/dashboard")}
                      >
                        <div className="p-2 rounded-lg bg-indigo-500/10">
                          <FaTachometerAlt size={14} />
                        </div>
                        Dashboard
                      </button>

                      {/* Logout */}
                      <button
                        onClick={handleLogOut}
                        className="w-full px-5 py-3.5 
                          flex items-center gap-3 
                          text-sm text-red-400
                          transition-all duration-200
                          
                          hover:bg-red-500/10 
                          hover:scale-[1.01]"
                      >
                        <div className="p-2 rounded-lg bg-red-500/10">
                          <FaSignOutAlt size={14} />
                        </div>
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <section className="pt-44 pb-32 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight"
        >
          <span className="block text-white drop-shadow-[0_5px_25px_rgba(255,255,255,0.15)]">
            Build Stunning Website
          </span>

          <span className="relative inline-block mt-2">
            {/* Gradient Text */}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent font-extrabold text-4xl md:text-5xl tracking-tight">
              {displayedText}
              <span className="animate-pulse ml-1">|</span>{" "}
              {/* Blinking Cursor */}
            </span>

            {/* Luxury Glow Behind Text */}
            <span className="absolute inset-0 blur-3xl opacity-50 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400"></span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-8 max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl leading-relaxed"
        >
          Describe your idea and let AI generate a modern, responsive,
          production-ready website.
        </motion.p>
        <button
          className="group relative px-10 py-4 rounded-2xl font-semibold mt-12 
    text-white overflow-hidden transition-all duration-300 
    bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
    hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]"
          onClick={() =>
            userData ? navigate("/dashboard") : setOpenLogin(true)
          }
        >
          <span className="flex items-center gap-2 relative z-10">
            {userData ? "Go to Dashboard" : "Get Started"}
            <FiArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
          </span>

          {/* Glow Overlay */}
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 
    bg-gradient-to-r from-indigo-400/20 via-purple-400/20 to-pink-400/20 blur-xl"
          ></span>
        </button>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-8"
            >
              <h1 className="text-xl font-semibold mb-3">{h}</h1>
              <p className="text-sm text-zinc-400">
                GenPixor.ai builds real website - clean code, animation,
                responsiveness and scalable structure.
              </p>
            </motion.div>
          ))}
        </div>
      </section>
      <footer
        className="relative bg-gradient-to-b from-black via-zinc-950 to-black 
             border-t border-white/10 
             pt-20 pb-10 text-zinc-400 overflow-hidden"
      >
        {/* Top Premium Gradient Border */}
        <div
          className="absolute top-0 left-0 w-full h-[2px] 
                  bg-gradient-to-r 
                  from-transparent 
                  via-purple-500/70 
                  to-transparent blur-sm"
        />

        {/* Extra Thin Light Line for Sharp Edge */}
        <div
          className="absolute top-0 left-0 w-full h-px 
                  bg-gradient-to-r 
                  from-transparent 
                  via-white/30 
                  to-transparent"
        />

        {/* Glow Effect (Your Existing One — Same) */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 
               w-[700px] h-[300px] bg-purple-600/10 
               blur-[150px] rounded-full pointer-events-none"
        ></div>

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {/* Brand Section */}
            <div className="space-y-5">
              <h1 className="text-3xl font-extrabold tracking-wide">
                <span
                  className="  text-xxl font-bold tracking-wide
          bg-gradient-to-r from-white via-indigo-300 to-purple-400
          bg-clip-text text-transparent"
                >
                  GenPixor.ai
                </span>
              </h1>

              <p className="text-sm md:text-base leading-relaxed max-w-sm">
                Build Modern, Responsive & Scalable Websites
              </p>

              {/* Social Icons Under Brand */}
              <div className="flex gap-4 pt-2">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/suraj-kumar-905827293"
                  target="_blank"
                  className="p-3 rounded-xl 
      bg-white/10 backdrop-blur-md 
      border border-white/20
      text-white
      transition-all duration-300
      hover:bg-[#0A66C2]
      hover:border-[#0A66C2]
      hover:text-white
      hover:shadow-lg hover:shadow-[#0A66C2]/40
      hover:scale-110"
                >
                  <FaLinkedin size={20} />
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/19somu7eXN/"
                  target="_blank"
                  className="p-3 rounded-xl 
      bg-white/10 backdrop-blur-md 
      border border-white/20
      text-white
      transition-all duration-300
      hover:bg-[#1877F2]
      hover:border-[#1877F2]
      hover:text-white
      hover:shadow-lg hover:shadow-[#1877F2]/40
      hover:scale-110"
                >
                  <FaFacebookF size={20} />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/invites/contact/?igsh=101vyuyd2ftrb&utm_content=kb86ozy"
                  target="_blank"
                  className="p-3 rounded-xl 
      bg-white/10 backdrop-blur-md 
      border border-white/20
      text-white
      transition-all duration-300
      hover:bg-gradient-to-r hover:from-pink-500 hover:to-yellow-500
      hover:border-pink-500
      hover:text-white
      hover:shadow-lg hover:shadow-pink-500/40
      hover:scale-110"
                >
                  <FaInstagram size={20} />
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  className="p-3 rounded-xl 
      bg-white/10 backdrop-blur-md 
      border border-white/20
      text-white
      transition-all duration-300
      hover:bg-[#FF0000]
      hover:border-[#FF0000]
      hover:text-white
      hover:shadow-lg hover:shadow-[#FF0000]/40
      hover:scale-110"
                >
                  <FaYoutube size={20} />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/8210601978"
                  target="_blank"
                  className="p-3 rounded-xl 
      bg-white/10 backdrop-blur-md 
      border border-white/20
      text-white
      transition-all duration-300
      hover:bg-[#25D366]
      hover:border-[#25D366]
      hover:text-white
      hover:shadow-lg hover:shadow-[#25D366]/40
      hover:scale-110"
                >
                  <FaWhatsapp size={20} />
                </a>
              </div>
            </div>

            {/* Links Section */}
            <div className="flex flex-col space-y-4">
              <h2 className="text-white font-semibold tracking-wide">
                Company
              </h2>

              <div className="flex flex-col space-y-1 text-sm">
                <Link
                  to="/about"
                  className="group flex items-center gap-3 px-3 py-2 rounded-lg
                 transition-all duration-300
                 hover:bg-white/5 hover:translate-x-1"
                >
                  <FaInfoCircle
                    className="text-purple-400 
                               group-hover:text-purple-300 
                               group-hover:scale-110 
                               transition duration-300"
                  />

                  <span className="group-hover:text-white transition">
                    About
                  </span>
                </Link>

                <Link
                  to="/terms"
                  className="group flex items-center gap-3 px-3 py-2 rounded-lg
                 transition-all duration-300
                 hover:bg-white/5 hover:translate-x-1"
                >
                  <FaFileContract
                    className="text-indigo-400 
                                 group-hover:text-indigo-300 
                                 group-hover:scale-110 
                                 transition duration-300"
                  />

                  <span className="group-hover:text-white transition">
                    Terms
                  </span>
                </Link>

                <Link
                  to="/privacy"
                  className="group flex items-center gap-3 px-3 py-2 rounded-lg
                 transition-all duration-300
                 hover:bg-white/5 hover:translate-x-1"
                >
                  <FaShieldAlt
                    className="text-green-400 
                              group-hover:text-green-300 
                              group-hover:scale-110 
                              transition duration-300"
                  />

                  <span className="group-hover:text-white transition">
                    Privacy
                  </span>
                </Link>

                <Link
                  to="/refund"
                  className="group flex items-center gap-3 px-3 py-2 rounded-lg
                 transition-all duration-300
                 hover:bg-white/5 hover:translate-x-1"
                >
                  <FaUndoAlt
                    className="text-pink-400 
                            group-hover:text-pink-300 
                            group-hover:scale-110 
                            transition duration-300"
                  />

                  <span className="group-hover:text-white transition">
                    Refund Policy
                  </span>
                </Link>

                <Link
                  to="/contact"
                  className="group flex items-center gap-3 px-3 py-2 rounded-lg
                 transition-all duration-300
                 hover:bg-white/5 hover:translate-x-1"
                >
                  <FaEnvelopeOpenText
                    className="text-yellow-400 
                                     group-hover:text-yellow-300 
                                     group-hover:scale-110 
                                     transition duration-300"
                  />

                  <span className="group-hover:text-white transition">
                    Contact
                  </span>
                </Link>

                 <Link
                  to="/pricing"
                  className="group flex items-center gap-3 px-3 py-2 rounded-lg
                 transition-all duration-300
                 hover:bg-white/5 hover:translate-x-1"
                >
                  <FaDollarSign
            className="text-green-500       /* Pricing color */
             group-hover:text-green-400  /* Hover me thoda lighter */
             group-hover:scale-110 
             transition duration-300"
/>

                  <span className="group-hover:text-white transition">
                    Pricing
                  </span>
                </Link>
              </div>
            </div>

            {/* Support Section */}
            <div className="space-y-10">
              <h2 className="text-white font-semibold tracking-wide text-lg">
                Support
              </h2>

              {/* Email */}
              <div className="flex items-start gap-4 text-sm">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  <FaEnvelope size={16} />
                </div>

                <div>
                  <p className="text-zinc-400 text-xs uppercase tracking-wider">
                    Email
                  </p>
                  <a
                    href="mailto:support@genpixor.ai"
                    className="hover:text-white transition"
                  >
                    support@genpixor.ai
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 text-sm">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <FaPhoneAlt size={16} />
                </div>

                <div>
                  <p className="text-zinc-400 text-xs uppercase tracking-wider">
                    Phone
                  </p>
                  <a
                    href="tel:+918210601978"
                    className="hover:text-white transition"
                  >
                    +91 8210601978
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 text-sm">
                <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400">
                  <FaMapMarkerAlt size={16} />
                </div>

                <div>
                  <p className="text-zinc-400 text-xs uppercase tracking-wider">
                    Location
                  </p>
                  <p className="text-zinc-300">Jaipur, Rajasthan, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-16">
            {/* Gradient Divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div
              className="pt-6 
      flex flex-col md:flex-row 
      justify-between items-center 
      gap-4 text-sm"
            >
              <p className="text-zinc-400 tracking-wide">
                &copy; {new Date().getFullYear()}{" "}
                <span
                  className="text-xxl font-bold tracking-wide
          bg-gradient-to-r from-white via-indigo-300 to-purple-400
          bg-clip-text text-transparent"
                >
                  GenPixor.ai
                </span>
                . All rights reserved.
              </p>

              <p className="flex items-center gap-2 text-zinc-400 group">
                <span className="flex items-center gap-1">
                  <FaCode className="text-indigo-400 animate-pulse" size={14} />
                  Made By
                </span>

                <a
                  href="https://suraj-9891.github.io/Suraj_Portfolio_web_2025/"
                  className="relative text-white font-semibold 
      transition-all duration-300
      hover:text-indigo-400
      hover:scale-105"
                >
                  Suraj Kumar
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
                </a>

                <FaHeart className="text-red-500 animate-pulse" size={14} />
              </p>
            </div>
          </div>
        </div>
      </footer>

      {openLogin && (
        <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />
      )}
    </div>
  );
};

export default Home;
