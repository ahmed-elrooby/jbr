"use client"
import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Link from "next/link"
import logo from "../../images/logo.jpg"
import Image from 'next/image';
const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const socialButtonVariants = {
    hover: {
      scale: 1.1,
      rotate: [0, -10, 10, 0],
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.9
    }
  };

  const serviceCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: {
      y: -3,
      backgroundColor: "rgba(55, 65, 81, 1)",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const linkVariants = {
    hover: {
      x: 5,
      color: "#f59e0b",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const scrollTopVariants = {
    hover: {
      scale: 1.1,
      color: "#f59e0b",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.9
    }
  };

  const waveVariants = {
    animate: {
      x: [0, -100, 0],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Animated Waves */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <motion.svg 
          className="w-full h-8"
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
          variants={waveVariants}
          animate="animate"
        >
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25" 
            className="fill-gray-700"
          ></path>
          <path 
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5" 
            className="fill-gray-600"
          ></path>
          <path 
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            className="fill-[#f59e0b]"
          ></path>
        </motion.svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-16 pb-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
        >
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <motion.div 
              whileHover="hover"
              variants={cardVariants}
              className="flex items-center gap-3 mb-6"
            >
              <motion.div 
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className=" cursor-pointer rounded-xl flex items-center justify-center"
              >
                {/* <Link href={"/"}> */}
                <Image 
              src={logo} 
              alt="Logo" 
              className="rounded-full" 
              width={60} 
              height={60} 
            />     
                {/* </Link> */}
         </motion.div>
              <div>
                <h3 className="text-2xl capitalize font-bold">jbr digital</h3>
                <p className="text-gray-300">نحو مستقبل رقمي أفضل</p>
              </div>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-gray-300 leading-relaxed mb-6 max-w-md">
              نحن شركة رائدة في مجال التكنولوجيا والتصميم، نقدم حلولاً رقمية متكاملة 
              تساعد عملائنا على النمو والازدهار في العصر الرقمي. 🌟
            </motion.p>
            
           <motion.div variants={itemVariants} className="flex gap-3">
  {[
    { name: 'فيسبوك', href: "https://www.facebook.com/share/1BmpB1zAit/", icon: '📘', color: 'hover:bg-blue-500' },
    { name: 'لينكد إن', href: "https://www.linkedin.com/company/jbr-digitall/", icon: '💼', color: 'hover:bg-blue-700' },
  ].map((social, index) => (
    <Link key={index} href={social.href} target="_blank">
      <motion.div
        variants={socialButtonVariants}
        whileHover="hover"
        whileTap="tap"
        className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center text-lg transition-all duration-300 cursor-pointer"
        title={social.name}
      >
        <motion.span whileHover={{ scale: 1.2 }}>
          {social.icon}
        </motion.span>
      </motion.div>
    </Link>
  ))}
</motion.div>

          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[#f59e0b]"
              >
                🔗
              </motion.span>
              روابط سريعة
            </h4>
            <ul className="space-y-3">
              {[
                { name: '🏠 الرئيسية', href: '/' },
                { name: '👥 من نحن', href: '/AboutPage' },
                { name: '🎨 مشاريعنا', href: '/MyprojectsPage' },
                { name: '👨‍💼 فريقنا', href: '/Team' },
                { name: '📞 اتصل بنا', href: '/ContactPage' }
              ].map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <motion.a 
                    href={link.href} 
                    variants={linkVariants}
                    whileHover="hover"
                    className="text-gray-300 transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                  >
                    <motion.span
                      whileHover={{ x: 3 }}
                    >
                      {link.name}
                    </motion.span>
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
        <motion.div variants={itemVariants}>
  <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
    <motion.span
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="text-[#f59e0b]"
    >
      📞
    </motion.span>
    معلومات الاتصال
  </h4>
  <div className="space-y-4">
    <motion.div 
      variants={itemVariants}
      className="flex items-start gap-3"
    >
      <motion.div
        whileHover={{ scale: 1.2 }}
        className="text-[#f59e0b] mt-1 flex-shrink-0"
      >
        <FaMapMarkerAlt />
      </motion.div>
      <div>
        <p className="text-gray-300">بني سويف – شارع عبد السلام عارف</p>
        <p className="text-gray-400 text-sm">السعودية – جدة – حي البوادي</p>
      </div>
    </motion.div>
    
    <motion.div 
      variants={itemVariants}
      className="flex items-center gap-3"
    >
      <motion.div
        whileHover={{ scale: 1.2 }}
        className="text-[#f59e0b] flex-shrink-0"
      >
        <FaPhone />
      </motion.div>
      <div>
        <p className="text-gray-300"> 501535428 966+</p>
        <p className="text-gray-300"> 1515110671 20+</p>
      </div>
    </motion.div>
    
    <motion.div 
      variants={itemVariants}
      className="flex items-center gap-3"
    >
      <motion.div
        whileHover={{ scale: 1.2 }}
        className="text-[#f59e0b] flex-shrink-0"
      >
        <FaEnvelope />
      </motion.div>
      <div>
        <p className="text-gray-300">info.jbrdigital@gmail.com</p>
      </div>
    </motion.div>

    {/* Working Hours */}
    <motion.div 
      variants={itemVariants}
      whileHover={{ scale: 1.02 }}
      className="mt-4 p-3 bg-gray-800 rounded-lg"
    >
      <p className="text-sm text-gray-300 flex items-center gap-2">
        <motion.span
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="text-[#f59e0b]"
        >
          🕒
        </motion.span>
        مواعيد العمل من السبت للخميس من 8 ص - 4 م
      </p>
    </motion.div>
  </div>
</motion.div>

        </motion.div>

        {/* Services Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="border-t border-gray-700 pt-8 mb-8"
        >
          <motion.h4 
            variants={itemVariants}
            className="text-lg font-bold mb-6 text-center flex items-center justify-center gap-2"
          >
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-[#f59e0b]"
            >
              🛠️
            </motion.span>
            خدماتنا
          </motion.h4>
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
          >
            {[
              { name: '🌐 تصميم المواقع', icon: '💻' },
              { name: '📱 تطبيقات الموبايل', icon: '📲' },
              { name: '🎨 تصميم الجرافيك', icon: '✨' },
              { name: '📊 التسويق الرقمي', icon: '🚀' }
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={serviceCardVariants}
                whileHover="hover"
                className="bg-gray-800 rounded-lg p-3 transition-colors duration-300 cursor-pointer"
              >
                <motion.div 
                  className="text-2xl mb-2"
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {service.icon}
                </motion.div>
                <p className="text-sm text-gray-300">{service.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div variants={itemVariants} className="text-center md:text-right">
              <p className="text-gray-400">
                © 2024 jbr digital. جميع الحقوق محفوظة. | صنع ب{' '}
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-red-500 inline-block"
                >
                  ❤️
                </motion.span>{' '}
                في مصر
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex items-center gap-6 text-sm text-gray-400">
              <motion.a 
                href="#" 
                whileHover={{ color: "#f59e0b", x: 3 }}
                className="transition-colors duration-300 cursor-pointer"
              >
                سياسة الخصوصية
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ color: "#f59e0b", x: 3 }}
                className="transition-colors duration-300 cursor-pointer"
              >
                شروط الاستخدام
              </motion.a>
              <motion.button 
                onClick={scrollToTop}
                variants={scrollTopVariants}
                whileHover="hover"
                whileTap="tap"
                className="flex items-center gap-2 transition-colors duration-300 cursor-pointer"
              >
                <motion.span
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <FaArrowUp />
                </motion.span>
                العودة للأعلى
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;