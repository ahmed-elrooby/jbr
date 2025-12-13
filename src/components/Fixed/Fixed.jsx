"use client";
import React, { useState, useEffect } from "react";
import { FaArrowUp, FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Fixed = ({ children }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [showMsg, setShowMsg] = useState(true);

  const handleCloseMsg = () => {
    setShowMsg(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      if (window.scrollY > 500 && !showWhatsApp) {
        setShowWhatsApp(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showWhatsApp]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const message = "مرحباً! 🎉\nأود الاستفسار عن خدماتكم الرقمية";
    const phoneNumber = "+201515110671"; 
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  // Animation variants
  const scrollTopVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 20 
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    hover: {
      scale: 1.1,
      backgroundColor: "#f59e0b",
      transition: {
        type: "spring",
        stiffness: 400
      }
    },
    tap: {
      scale: 0.9
    }
  };

  const whatsappButtonVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      x: -20 
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: 0.2
      }
    },
    hover: {
      scale: 1.15,
      rotate: [0, -5, 5, 0],
      transition: {
        rotate: {
          duration: 0.5,
          repeat: 0
        }
      }
    },
    tap: {
      scale: 0.9
    }
  };

  const messageVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.9 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      scale: 0.9,
      transition: {
        duration: 0.3
      }
    }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.1, 1],
      opacity: [0.2, 0.4, 0.2],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const tooltipVariants = {
    hidden: { 
      opacity: 0, 
      x: -10,
      scale: 0.8 
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 25
      }
    }
  };

  return (
    <>
      {children}

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-top"
            variants={scrollTopVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            whileHover="hover"
            whileTap="tap"
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 bg-[#f59e0b] text-white p-3 rounded-full shadow-2xl flex items-center justify-center"
          >
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <FaArrowUp />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp Section */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {showWhatsApp && showMsg && (
            <motion.div
              key="whatsapp-message"
              variants={messageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-2xl shadow-2xl p-4 mb-3 max-w-xs border border-green-100 relative"
            >
              <div className="flex items-start gap-2">
                <motion.div 
                  className="bg-green-50 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                >
                  <span className="text-green-600 text-lg">👋</span>
                </motion.div>
                <div className="relative">
                  <motion.span
                    onClick={handleCloseMsg}
                    whileHover={{ scale: 1.2, backgroundColor: "#ef4444", color: "white" }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute -top-6 bg-gray-100 -right-14 cursor-pointer text-xs w-6 h-6 flex items-center justify-center text-center rounded-full font-bold"
                  >
                    ×
                  </motion.span>
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-800 text-sm font-medium mb-1"
                  >
                    مرحباً بك! 🌟
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-gray-600 text-xs"
                  >
                    هل تحتاج مساعدة في مشروعك الرقمي؟
                  </motion.p>
                </div>
              </div>
              <motion.div 
                className="w-3 h-3 bg-white transform rotate-45 absolute -bottom-1 right-8 border-r border-b border-green-100"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showWhatsApp && (
            <motion.div
              key="whatsapp-button"
              variants={whatsappButtonVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              whileHover="hover"
              whileTap="tap"
              className="relative group"
            >
              {/* Pulsing effect */}
              <motion.div
                variants={pulseVariants}
                animate="pulse"
                className="absolute inset-0 rounded-full bg-green-500"
              />
              
              {/* Main button */}
              <motion.button
                onClick={openWhatsApp}
                className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl relative z-10"
                whileHover={{ 
                  boxShadow: "0 10px 25px -5px rgba(34, 197, 94, 0.4)" 
                }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 5
                  }}
                >
                  <FaWhatsapp className="text-xl" />
                </motion.div>
              </motion.button>

              {/* Tooltip */}
              <motion.div
                variants={tooltipVariants}
                initial="hidden"
                whileHover="visible"
                className="absolute left-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-xs py-2 px-3 rounded-lg shadow-lg whitespace-nowrap"
              >
                تواصل معنا على الواتساب
                <motion.div 
                  className="w-2 h-2 bg-gray-900 transform rotate-45 absolute -left-1 top-1/2 -translate-y-1/2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Fixed;