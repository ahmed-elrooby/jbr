"use client"
import React, { useContext, useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { contextdata } from '@/Provider/Context';

const ContactSection = () => {
    const {handleSubmit,initialvalues,validation,loadding} = useContext(contextdata)
  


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
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };




  const formItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.95
    }
  };

  const iconVariants = {
    hidden: { opacity: 0, rotate: -180, scale: 0 },
    visible: {
      opacity: 1,
      rotate: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    },
    hover: {
      rotate: 360,
      scale: 1.1,
      transition: {
        duration: 0.5,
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

  const inputFocusVariants = {
    focus: {
      scale: 1.02,
      boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const contactInfo = [
    {
      icon: <FaPhone className="text-xl" />,
      title: '📞 الهاتف',
      details: [' 00966501535428 966+', ' 1515110671 20+'],
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      icon: <FaEnvelope className="text-xl" />,
      title: '📧 البريد الإلكتروني',
      details: ['info.jbrdigital@gmail.com'],
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      icon: <FaMapMarkerAlt className="text-xl" />,
      title: '📍 العنوان',
details: ['بني سويف – شارع عبد السلام عارف', 'السعودية – جدة – حي البوادي'],
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      icon: <FaClock className="text-xl" />,
      title: '🕒 أوقات العمل',
      details: ['السبت - الخميس: 8 ص  4 م', 'الجمعة : إجازة'],
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    }
  ];

  return (
    <section className="pt-8 px-4 bg-gradient-to-br from-gray-50 to-white">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl flex items-center gap-1 justify-center font-bold text-secondary mb-4">
            تواصل معنا  <motion.span
        animate={{ rotate: [0, 20, -20, 10, -10, 0] }} 
        transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }} 
        className="block"
      >
        📞
      </motion.span>          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            نحن هنا لمساعدتك! تواصل معنا وسنكون سعداء بالرد على استفساراتك
          </p>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-1 bg-[#f59e0b] mx-auto mt-4 rounded-full"
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Info */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-secondary mb-6 flex items-center gap-2">
                <motion.span 
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 5
                  }}
                  className="text-[#f59e0b]"
                >
                  💼
                </motion.span>
                معلومات التواصل
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                نحن دائماً على استعداد للاستماع إليك ومساعدتك في تحقيق أهدافك. 
                لا تتردد في التواصل معنا عبر أي من الوسائل التالية:
              </p>
            </motion.div>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover="hover"
                  className={`${item.bgColor} p-6 rounded-2xl shadow-lg border border-white cursor-pointer`}
                >
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <motion.div 
                      variants={iconVariants}
                      whileHover="hover"
                      className={`${item.iconColor} bg-white p-3 rounded-xl shadow-md`}
                    >
                      {item.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-bold text-secondary mb-3 text-lg">
                        {item.title}
                      </h4>
                      {item.details.map((detail, idx) => (
                        <motion.p
                          key={idx}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + idx * 0.1 }}
                          className="text-gray-600 mb-1 last:mb-0 text-sm"
                        >
                          {detail}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Media */}
            <motion.div 
              variants={itemVariants}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <h4 className="font-bold text-secondary mb-4 text-lg flex items-center gap-2">
                <motion.span
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 7
                  }}
                  className="text-[#f59e0b]"
                >
                  🌐
                </motion.span>
                وسائل التواصل الاجتماعي
              </h4>
              <div className="flex gap-4">
                {[
    { name: 'فيسبوك', href: "https://www.facebook.com/share/1BmpB1zAit/", icon: '📘', color: 'hover:bg-blue-500' },
    { name: 'لينكد إن', href: "https://www.linkedin.com/company/jbr-digitall/", icon: '💼', color: 'hover:bg-blue-700' },
  ].map((social, index) => (
                  <motion.button
                    key={index}
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className={`w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-lg border border-gray-200 ${social.color}`}
                    title={social.name}
                  >
                    <motion.span
                      whileHover={{ 
                        scale: 1.3,
                        rotate: [0, -10, 10, 0]
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {social.icon}
                    </motion.span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Contact orm */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100"
          >
            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-3 mb-6"
            >
              <motion.div 
                variants={iconVariants}
                whileHover="hover"
                className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center"
              >
                <FaPaperPlane className="text-white text-xl" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold text-secondary">أرسل رسالة ✉️</h3>
                <p className="text-gray-500 text-sm">سنرد عليك في أقرب وقت ممكن</p>
              </div>
            </motion.div>
<Formik
  initialValues={initialvalues}
  validationSchema={validation}
  onSubmit={async (values, { resetForm }) => {
    await handleSubmit(values); 
    resetForm(); 
  }}
>

                            <Form className="space-y-6">
                              <motion.div
                                variants={containerVariants}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                              >
                                <motion.div variants={formItemVariants} className="flex relative flex-col items-start gap-2">
                                  <label className="block text-sm font-medium text-gray-700">الاسم الكامل *</label>
                                  <motion.div
                                    whileFocus="focus"
                                    variants={inputFocusVariants}
                                    className="w-full"
                                  >
                                    <Field 
                                      type="text" 
                                      name="name" 
                                      className="w-full outline-none px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-gray-50 placeholder-gray-400"
                                      placeholder="أدخل اسمك الكامل"
                                    />
                                  </motion.div>
                                  <ErrorMessage 
                                    component="span" 
                                    name='name' 
                                    className="text-red-500 text-xs mt-1 block" 
                                  />
                                  <motion.span 
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute right-3 top-10 text-gray-400"
                                  >
                                    👤
                                  </motion.span>
                                </motion.div>
                                
                                <motion.div variants={formItemVariants} className="flex relative flex-col items-start gap-2">
                                  <label className="block text-sm font-medium text-gray-700">اسم الشركة *</label>
                                  <motion.div
                                    whileFocus="focus"
                                    variants={inputFocusVariants}
                                    className="w-full"
                                  >
                                    <Field 
                                      type="text" 
                                      name="company" 
                                      className="w-full outline-none px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-gray-50 placeholder-gray-400"
                                      placeholder="أدخل اسم الشركة"
                                    />
                                  </motion.div>
                                  <ErrorMessage 
                                    component="span" 
                                    name='company' 
                                    className="text-red-500 text-xs mt-1 block" 
                                  />
                                  <motion.span 
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                    className="absolute right-3 top-10 text-gray-400"
                                  >
                                    🏢
                                  </motion.span>
                                </motion.div>
                              </motion.div>
          
                              <motion.div
                                variants={containerVariants}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                              >
                                <motion.div variants={formItemVariants} className="flex flex-col relative items-start gap-2">
                                  <label className="block text-sm font-medium text-gray-700">البريد الإلكتروني *</label>
                                  <motion.div
                                    whileFocus="focus"
                                    variants={inputFocusVariants}
                                    className="w-full"
                                  >
                                    <Field 
                                      type="email" 
                                      name="email" 
                                      className="w-full outline-none px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-gray-50 placeholder-gray-400"
                                      placeholder="example@domain.com"
                                    />
                                  </motion.div>
                                  <ErrorMessage 
                                    component="span" 
                                    name='email' 
                                    className="text-red-500 text-xs mt-1 block" 
                                  />
                                  <motion.span 
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                                    className="absolute right-3 top-10 text-gray-400"
                                  >
                                    📧
                                  </motion.span>
                                </motion.div>
                                
                                <motion.div variants={formItemVariants} className="flex flex-col relative items-start gap-2">
                                  <label className="block text-sm font-medium text-gray-700">رقم الهاتف</label> 
                                  <motion.div
                                    whileFocus="focus"
                                    variants={inputFocusVariants}
                                    className="w-full"
                                  >
                                    <Field 
                                      type="text" 
                                      name="phone" 
                                      className="w-full outline-none px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-gray-50 placeholder-gray-400"
                                      placeholder="01XXXXXXXX"
                                    />
                                  </motion.div>
                                  <ErrorMessage 
                                    component="span" 
                                    name='phone' 
                                    className="text-red-500 text-xs mt-1 block" 
                                  />
                                  <motion.span 
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                                    className="absolute right-3 top-10 text-gray-400"
                                  >
                                    📞
                                  </motion.span>
                                </motion.div>      
                              </motion.div>
          
                              <motion.div
                                variants={containerVariants}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                              >
                                <motion.div variants={formItemVariants} className="flex relative flex-col items-start gap-2">
                                  <label className="block text-sm font-medium text-gray-700">الموضوع *</label> 
                                  <motion.div
                                    whileFocus="focus"
                                    variants={inputFocusVariants}
                                    className="w-full"
                                  >
                                    <Field 
                                      as="textarea" 
                                      name="message" 
                                      className="w-full outline-none px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-gray-50 placeholder-gray-400 resize-none"
                                      placeholder="موضوع الرسالة"
                                      rows="3"
                                    />
                                  </motion.div>
                                  <ErrorMessage 
                                    component="span" 
                                    name='message' 
                                    className="text-red-500 text-xs mt-1 block" 
                                  />
                                  <motion.span 
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 2 }}
                                    className="absolute right-3 top-10 text-gray-400"
                                  >
                                    💬
                                  </motion.span>
                                </motion.div>
                                
                                <motion.div variants={formItemVariants} className="flex relative flex-col items-start gap-2">
                                  <label className="block text-sm font-medium text-gray-700">نوع المشروع *</label> 
                                  <motion.div
                                    whileFocus="focus"
                                    variants={inputFocusVariants}
                                    className="w-full"
                                  >
                                    <Field 
                                      type="text" 
                                      name="projectType" 
                                      placeholder="نوع المشروع"
                                      className="w-full outline-none px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-gray-50 appearance-none "
                                    />
                                  </motion.div>
                                  <ErrorMessage 
                                    component="span" 
                                    name='projectType' 
                                    className="text-red-500 text-xs mt-1 block" 
                                  />
                                  <motion.span 
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 2.5 }}
                                    className="absolute right-3 top-10 text-gray-400"
                                  >
                                    📂
                                  </motion.span>
                                </motion.div>
                              </motion.div>
          
                              <motion.div variants={formItemVariants} className="pt-4">
                                <motion.button
                                  variants={buttonVariants}
                                  whileHover="hover"
                                  whileTap="tap"
                                  type='submit' 
                                  disabled={loadding}
                                  className="w-full bg-gradient-to-br from-primary to-secondary text-white font-medium py-4 px-6 rounded-xl focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                  {loadding ? (
                                    <>
                                      <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                      />
                                      جاري الإرسال...
                                    </>
                                  ) : (
                                    <>
                                      <FaPaperPlane className="text-white" />
                                      إرسال الرسالة
                                    </>
                                  )}
                                </motion.button>
                              </motion.div>
                            </Form>
            </Formik>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;