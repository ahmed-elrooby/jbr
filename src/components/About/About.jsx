"use client"
import React from 'react';
import { FaUsers, FaAward, FaHeart, FaCheck, FaLightbulb, FaArrowLeft, FaRocket, FaPhone, FaBriefcase } from 'react-icons/fa';
import Lottie from 'lottie-react';
import aboutLottie from "../../images/about.json";
import company from "../../images/company.json";
import { motion } from 'framer-motion';
import CountUp from "react-countup";

const AboutPage = () => {
const stats = [
  { number: 50, label: 'مشروع مكتمل', icon: <FaRocket className="text-2xl text-blue-500" /> },
  { number: 5, label: 'سنوات خبرة', icon: <FaAward className="text-2xl text-yellow-500" /> },
  { number: 30, label: 'عميل سعيد', icon: <FaHeart className="text-2xl text-red-500" /> },
  { number: 15, label: 'جائزة وتكريم', icon: <FaAward className="text-2xl text-green-500" /> }
];

  const values = [
    {
      icon: <FaLightbulb className="text-3xl text-yellow-500" />,
      title: 'الابتكار',
      description: 'نبحث دائماً عن أفكار جديدة وحلول مبتكرة لتقديم أفضل الخدمات لعملائنا'
    },
    {
      icon: <FaHeart className="text-3xl text-red-500" />,
      title: 'الشغف',
      description: 'نعمل بشغف وحب لما نقوم به، وهذا ما يجعلنا نقدم الأفضل دائماً'
    },
    {
      icon: <FaUsers className="text-3xl text-blue-500" />,
      title: 'العمل الجماعي',
      description: 'نؤمن بقوة العمل الجماعي ونسعى لبناء فريق متماسك ومبدع'
    },
    {
      icon: <FaAward className="text-3xl text-green-500" />,
      title: 'الجودة',
      description: 'نلتزم بأعلى معايير الجودة في كل مشروع ننفذه وكل خدمة نقدمها'
    }
  ];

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
      y: -8,
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const statCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-8 overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-l from-blue-50 to-indigo-50">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <motion.div
            variants={pulseVariants}
            animate="pulse"
            className="absolute top-10 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl"
          ></motion.div>
          <motion.div
            variants={pulseVariants}
            animate="pulse"
            initial={{ scale: 1, opacity: 0.3 }}
            className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl"
          ></motion.div>
          <motion.div
            variants={pulseVariants}
            animate="pulse"
            initial={{ scale: 1, opacity: 0.3 }}
            className="absolute -bottom-8 left-20 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl"
          ></motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="text-center"
            >
              <motion.h1 
                variants={itemVariants}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight"
              >
                من <span className="text-blue-600">نحن</span>
              </motion.h1>
              <motion.p 
                variants={itemVariants}
                className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-lg mr-auto"
              >
                نحن فريق من المحترفين المتحمسين الذين يجمعهم حب الابتكار والتكنولوجيا. نعمل معاً لتحويل الأفكار إلى حلول رقمية مذهلة.
              </motion.p>
              <motion.div 
                variants={itemVariants}
                className="flex gap-4 justify-center flex-wrap"
              >
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-lg flex items-center gap-2"
                >
                  <FaRocket /> مشاريعنا
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 flex items-center gap-2"
                >
                  <FaPhone /> اتصل بنا
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative h-64 md:h-80 lg:h-96"
            >
              <Lottie
                animationData={aboutLottie}
                loop={true}
                autoplay={true}
                className="w-full h-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

     <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              variants={statCardVariants}
              whileHover="hover"
              className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl text-center border border-gray-100 shadow-sm cursor-pointer"
            >
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
                className="flex justify-center mb-3"
              >
                {stat.icon}
              </motion.div>

              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: "spring", stiffness: 200 }}
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-1"
              >
                <CountUp 
                  start={0} 
                  end={stat.number} 
                  duration={2} 
                  suffix="+" 
                />
              </motion.div>

              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

      {/* Our Story Section */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideInRight}
              className="order-2 lg:order-1"
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-blue-600 bg-blue-100 p-2 rounded-lg"
                  >
                    📖
                  </motion.span>
                  قصتنا
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    تأسست شركتنا في عام 2015 بمجموعة صغيرة من المطورين المتحمسين الذين آمنوا بقوة التكنولوجيا في تغيير العالم.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    بدأنا رحلتنا بمشاريع صغيرة ومع الوقت توسع فريقنا وازدادت خبراتنا وتنوعت مجالات عملنا.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    اليوم نحن فخورون بكوننا شركة رائدة في تقديم الحلول الرقمية المبتكرة التي تلبي احتياجات العصر الحديث.
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideInLeft}
              className="h-64 md:h-80 relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-blue-100">
                <Lottie
                  animationData={company}
                  loop={true}
                  autoplay={true}
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="max-w-3xl mx-auto mb-12"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              قيمنا <span className="text-blue-600">💎</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-600 text-lg">
              هذه المبادئ توجه كل قرار نتخذه وكل عمل نقوم به لضمان تقديم أفضل الحلول لعملائنا
            </motion.p>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-1 bg-blue-600 mx-auto mt-6 rounded-full"
            ></motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover="hover"
                className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl text-center border border-gray-100 group cursor-pointer"
              >
                <motion.div 
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.3
                  }}
                  transition={{ duration: 0.5 }}
                  className="flex justify-center mb-4"
                >
                  {value.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideInRight}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                لماذا تختارنا؟ <motion.span 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-yellow-300 inline-block"
                >
                  🎯
                </motion.span>
              </h2>

              <div className="space-y-4">
                {[
                  'فريق محترف ذو خبرة واسعة',
                  'جودة عالية في التنفيذ',
                  'دعم فني مستمر',
                  'أسعار تنافسية',
                  'تسليم في الوقت المحدد',
                  'حلول مبتكرة ومخصصة'
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                      className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0"
                    >
                      <FaCheck className="text-white text-xs" />
                    </motion.div>
                    <span className="text-lg">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideInLeft}
              whileHover={{ y: -5 }}
              className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20"
            >
              <h3 className="text-2xl font-bold mb-4 text-center">ماذا يميزنا؟</h3>
              <p className="text-lg text-white/90 text-center leading-relaxed">
                نجمع بين الخبرة التقنية العميقة والفهم الشامل لاحتياجات العمل لإنشاء حلول رقمية ليست فقط فعالة ولكن أيضاً مستدامة وقابلة للتطوير.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-center justify-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={containerVariants}
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <motion.span
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-indigo-600 bg-indigo-100 p-2 rounded-lg"
                  >
                    🔭
                  </motion.span>
                  رؤيتنا المستقبلية
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    نطمح أن نكون الشركة الرائدة في تقديم الحلول الرقمية المتكاملة في المنطقة، مع التركيز على الابتكار والجودة.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    نسعى لمواصلة الابتكار وتطوير حلول تلبي متطلبات العصر الرقمي المتسارع وتواكب أحدث التقنيات العالمية.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    نؤمن بأن المستقبل الرقمي يحمل فرصاً لا حدود لها، ونعمل على تمكين عملائنا من الاستفادة القصوى من هذه الفرص.
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="max-w-4xl mx-auto px-4 sm:px-6"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-6">
            مستعدون لبدء مشروعك القادم؟ <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-yellow-300 inline-block"
            >
              🚀
            </motion.span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            دعنا نعمل معاً لتحويل أفكارك إلى واقع ملموس يلبي تطلعاتك ويتجاوز توقعاتك
          </motion.p>
          <motion.div variants={itemVariants} className="flex gap-4 justify-center flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-xl transition-all duration-300 shadow-lg flex items-center gap-2"
            >
              <FaPhone /> اتصل بنا الآن
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-3 px-8 rounded-xl transition-all duration-300 flex items-center gap-2"
            >
              <FaBriefcase /> عرض المشاريع
            </motion.button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;