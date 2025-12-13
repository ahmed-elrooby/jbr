"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from "../../images/logo.jpg";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const links = [
    { id: 0, title: "الرئيسية", href: "/" },
    { id: 1, title: "من نحن", href: "/AboutPage" },
    { id: 2, title: "مشاريعنا", href: "/MyprojectsPage" },
    { id: 3, title: "عملاؤنا", href: "/ClientPage" },
    { id: 4, title: "فريقنا", href: "/Team" },
    { id: 5, title: "اتصل بنا", href: "/ContactPage" },
  ];

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false); 
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation variants
  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    scrolled: {
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      backdropFilter: "blur(10px)",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const logoVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        duration: 0.6
      }
    },
    hover: {
      scale: 1.1,
      rotate: 360,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      color: "#3b82f6",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const mobileMenuItemVariants = {
    closed: { opacity: 0, x: 50 },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    hover: {
      x: 10,
      backgroundColor: "rgba(59, 130, 246, 0.1)",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const hamburgerVariants = {
    closed: {
      rotate: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    open: {
      rotate: 180,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const line1Variants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 7 }
  };

  const line2Variants = {
    closed: { opacity: 1, width: "20px" },
    open: { opacity: 0, width: "0px" }
  };

  const line3Variants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -7 }
  };

  return (
    <motion.header 
      initial="hidden"
      animate={["visible", scrolled ? "scrolled" : ""]}
      variants={headerVariants}
      className="fixed top-0 left-0 w-full z-[1000] bg-white shadow-lg"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">
        <Link href="/" className="font-bold border-none focus:border-none text-xl text-primary">
          <motion.div
            variants={logoVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            <Image 
              src={logo} 
              alt="Logo" 
              className="rounded-full" 
              width={60} 
              height={60} 
            />
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <motion.ul
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
              }
            }
          }}
          className="hidden lg:flex lg:flex-row lg:gap-6"
        >
          {links.map((item) => (
            <motion.li 
              key={item.id} 
              variants={menuItemVariants}
              whileHover="hover"
              className="relative"
            >
              <Link
                href={item.href}
                className={`
                  relative block font-bold text-[18px] py-2 transition
                  after:content-[""]
                  after:absolute after:right-0 after:bottom-0
                  after:h-[3px] after:bg-primary after:rounded-md
                  after:transition-all after:duration-300
                  ${
                    pathname === item.href
                      ? "text-primary after:w-full"
                      : "text-secondary after:w-0 hover:text-primary hover:after:w-full"
                  }
                `}
              >
                {item.title}
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        {/* Mobile Menu Button */}
        <motion.div
          id="menu"
          onClick={() => setOpen(!open)}
          className="relative flex flex-col gap-1 cursor-pointer lg:hidden group"
          variants={hamburgerVariants}
          animate={open ? "open" : "closed"}
        >
          <motion.span
            variants={line1Variants}
            className="w-[40px] bg-primary h-[4px] rounded-full"
          />
          <motion.span
            variants={line2Variants}
            className="bg-primary h-[3px] rounded-full origin-center"
          />
          <motion.span
            variants={line3Variants}
            className="w-[40px] bg-primary h-[4px] rounded-full"
          />
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="absolute top-20  left-0 w-full bg-white z-[100] lg:hidden"
            >
<div className="flex flex-col items-stretch w-full justify-center h-full">
                <motion.ul
                  variants={{
                    open: {
                      transition: {
                        staggerChildren: 0.1,
                        delayChildren: 0.2
                      }
                    }
                  }}
                  className="text-center space-y-8"
                >
                  {links.map((item) => (
                    <motion.li 
                      key={item.id} 
                      variants={mobileMenuItemVariants}
                      whileHover="hover"
                      className="overflow-hidden w-full"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`
                          relative block font-bold w-full text-2xl py-3 px-6 rounded-lg transition-all
                          ${
                            pathname === item.href
                              ? "text-primary bg-blue-50 w-full block"
                              : "text-secondary hover:text-primary hover:bg-gray-50"
                          }
                        `}
                      >
                        <motion.span
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.title}
                        </motion.span>
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>

              
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;