"use client"
import React, { useContext, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import { contextdata } from '@/Provider/Context';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const TeamSection = () => {
  const {team} = useContext(contextdata)
  console.log(team)
  const [selectedMember, setSelectedMember] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMember(null);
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
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  };

  // Function to get emoji based on role
  const getRoleEmoji = (roleTitle) => {
    if (!roleTitle) return '👤';
    
    const role = roleTitle.toLowerCase();
    if (role.includes('فرونت') || role.includes('واجهة')) return '💻';
    if (role.includes('باك') || role.includes('خلفية')) return '⚙️';
    if (role.includes('مدير') || role.includes('منجر')) return '👔';
    if (role.includes('مصمم')) return '🎨';
    if (role.includes('تسويق')) return '📊';
    return '👤';
  };
const getImageUrl = (filePath) => {
  if (!filePath) return null;

  if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
    return filePath;
  }

  return `https://jbrdigital.runasp.net${filePath}`;
};


  return (
    <section className='px-6 py-16 bg-gray-50'>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className='mb-12 text-center'
      >
        <motion.h2 variants={itemVariants} className='mb-4 text-3xl font-bold md:text-4xl text-secondary'>
          فريقنا <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            👥
          </motion.span>
        </motion.h2>
        <motion.p variants={itemVariants} className='max-w-2xl mx-auto text-gray-600'>
          فريقنا المتميز من المحترفين الذين يعملون بجد لتحقيق أفضل النتائج لعملائنا 🏆
        </motion.p>
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className='w-24 h-1 bg-[#f59e0b] mx-auto block mt-4'
        ></motion.span>
      </motion.div>

      {/* Swiper Slider */}
      <div className='mx-auto max-w-7xl'>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="team-swiper"
        >
          {team?.map((member) => (
            <SwiperSlide key={member.id}>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover="hover"
                className='overflow-hidden text-center transition-all duration-300 bg-white shadow-lg cursor-pointer rounded-xl hover:shadow-2xl'
                onClick={() => openModal(member)}
              >
                <div className='relative h-[240px] bg-gradient-to-br from-primary to-secondary'>
                  {
                    <img
                      src={getImageUrl(member?.file)}
                      alt={member.fullName}
                      fill
                       unoptimized
                      className="object-cover w-full h-full"
                     
                    />
                  }
                  {member.isManager && (
                    <div className='absolute px-2 py-1 text-xs font-bold text-white bg-yellow-500 rounded-full top-3 right-3'>
                      مدير
                    </div>
                  )}
                </div>
                <div className='p-6'>
                  <h1 className='mb-1 text-xl font-bold text-secondary'>{member.fullName}</h1>
                  <p className='text-[#f59e0b] font-semibold mb-3'>{member.roleTitle}</p>
                  <p className='text-sm leading-relaxed text-gray-600 line-clamp-3'>
                    {member.bio || 'لا توجد نبذة تعريفية'}
                  </p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className='flex items-center justify-center gap-1 mx-auto mt-4 text-sm font-medium transition-colors duration-300 text-primary hover:text-secondary'
                  >
                    📖 عرض التفاصيل
                  </motion.button>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && selectedMember && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pt-8 mt-16 bg-black bg-opacity-50"
            onClick={closeModal}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <div className="p-6 text-white bg-gradient-to-r from-primary to-secondary rounded-t-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {selectedMember.file ? (
                        <div className="relative w-16 h-16 overflow-hidden bg-white rounded-full">
                          <img
                            src={getImageUrl(selectedMember.file)}
                            alt={selectedMember.fullName}
                            className="object-cover w-full h-full"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="absolute inset-0 items-center justify-center hidden text-2xl bg-gray-200">
                            {getRoleEmoji(selectedMember.roleTitle)}
                          </div>
                        </div>
                      ) : (
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          className="flex items-center justify-center w-16 h-16 text-2xl rounded-full bg-white/20"
                        >
                          {getRoleEmoji(selectedMember.roleTitle)}
                        </motion.div>
                      )}
                      <div>
                        <h2 className="text-2xl font-bold">{selectedMember.fullName}</h2>
                        <p className="text-white/90">{selectedMember.roleTitle}</p>
                        {selectedMember.isManager && (
                          <span className="inline-block px-2 py-1 mt-1 text-xs font-bold text-white bg-yellow-500 rounded-full">
                            مدير الفريق
                          </span>
                        )}
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={closeModal}
                      className="text-2xl text-white transition-colors duration-300 hover:text-gray-200"
                    >
                      ✕
                    </motion.button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-6">
                    <h3 className="flex items-center gap-2 mb-3 text-lg font-semibold text-secondary">
                      <motion.span
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        📝
                      </motion.span>
                      نبذة عني
                    </h3>
                    <p className="leading-relaxed text-justify text-gray-600">
                      {selectedMember.bio || 'لا توجد نبذة تعريفية'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2">
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-3 p-4 rounded-lg bg-gray-50"
                    >
                      <div className="text-xl text-primary">
                        <motion.span
                          animate={{ y: [0, -2, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          📧
                        </motion.span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                        <p className="font-medium text-secondary">{selectedMember.email || 'غير متوفر'}</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-3 p-4 rounded-lg bg-gray-50"
                    >
                      <div className="text-xl text-primary">
                        <motion.span
                          animate={{ y: [0, -2, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        >
                          📞
                        </motion.span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">الهاتف</p>
                        <p className="font-medium text-secondary">{selectedMember.phone || 'غير متوفر'}</p>
                      </div>
                    </motion.div>
                  </div>

                  {selectedMember.linkedIn && (
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-3 p-4 mb-6 rounded-lg bg-blue-50"
                    >
                      <div className="text-xl text-blue-600">💼</div>
                      <div>
                        <p className="text-sm text-gray-500">LinkedIn</p>
                        <Link
                          href={selectedMember.linkedIn.startsWith('http') ? selectedMember.linkedIn : `https://${selectedMember.linkedIn}`}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-medium text-blue-600 hover:underline"
                        >
                          عرض الملف الشخصي
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200">
                  <div className="flex flex-col justify-end gap-3 sm:flex-row">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={closeModal}
                      className="px-6 py-3 font-medium text-gray-700 transition-colors duration-300 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      إغلاق
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (selectedMember.phone) {
                          window.open(`tel:${selectedMember.phone}`);
                        }
                        closeModal();
                      }}
                      className="flex items-center gap-2 px-6 py-3 font-medium text-white transition-colors duration-300 rounded-lg bg-primary hover:bg-secondary"
                    >
                      <span>📞</span>
                      تواصل مع {selectedMember.fullName.split(' ')[0]}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TeamSection;