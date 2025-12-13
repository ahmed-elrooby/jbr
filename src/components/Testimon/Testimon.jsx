"use client"
import { contextdata } from '@/Provider/Context';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useContext } from 'react';
import { FaStar, FaQuoteRight } from 'react-icons/fa';
import CountUp from "react-countup";

const TestimonialsSection = () => {


    const router = useRouter()
   const {testimonials} = useContext(contextdata)
const stats = [
  { number: 50, label: 'عميل راضي', class: "text-green-700", icon: '😊', suffix: '' },
  { number: 8, label: 'سنوات خبرة', class: "text-blue-500", icon: '🏆', suffix: '' },
  { number: 95, label: 'معدل الرضا', class: "text-yellow-500", icon: '⭐', suffix: '%' },
  { number: 12, label: 'جائزة تميز', class: "text-red-500", icon: '🎯', suffix: '' }
];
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // دالة لعرض النجوم
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={`text-lg ${
          index < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className='py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden'>
      {/* خلفية ديكورية */}
      <div className='absolute top-0 right-0 w-72 h-72 bg-blue-200 rounded-full -translate-y-36 translate-x-36 opacity-50'></div>
      <div className='absolute bottom-0 left-0 w-96 h-96 bg-indigo-200 rounded-full translate-y-48 -translate-x-48 opacity-50'></div>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className='max-w-7xl mx-auto relative z-10'
      >
        {/* الهيدر */}
        <motion.div variants={itemVariants} className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>
            آراء عملائنا <span className='text-blue-600'>💬</span>
          </h2>
          <p className='text-gray-600 max-w-2xl mx-auto text-lg'>
            اكتشف ما يقوله عملاؤنا عن تجربتهم معنا ومدى رضاهم عن خدماتنا
          </p>
          <span className='w-24 h-1 block bg-blue-600 mx-auto mt-4 rounded-full'></span>
        </motion.div>

        {/* شبكة التستيمونيالز */}
        <motion.div 
          variants={containerVariants}
          className='grid grid-cols-1 lg:grid-cols-2 gap-8'
        >
          {testimonials?.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.3 }
              }}
              className='bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 relative'
            >
              <div className='absolute top-6 left-6 text-blue-100 text-4xl'>
                <FaQuoteRight />
              </div>

              <div className='relative z-10'>
                <div className='flex gap-1 mb-6'>
                  {renderStars(testimonial.rating)}
                </div>

                <p className='text-gray-700 text-lg leading-relaxed mb-8 text-right'>
                  "{testimonial.comment}"
                </p>

                <div className='flex items-center gap-4'>
                  

                  <div className='flex-1 text-right'>
                    <h4 className='font-bold text-gray-800 text-lg'>
                      {testimonial.clientName}
                    </h4>
                    <p className='text-blue-600 font-medium'>
                      {testimonial.clientCompany}
                    </p>
                  </div>
                </div>
              </div>

              <div className='absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-blue-500 to-transparent rounded-tr-2xl opacity-10'></div>
            </motion.div>
          ))}
        </motion.div>

        <section className="py-16 bg-white">
           <div className="max-w-7xl mx-auto px-4 sm:px-6">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
               {stats.map((stat, idx) => (
                 <div 
                   key={idx} 
                   className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl text-center border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
                 >
                   <div className="text-3xl mb-2">{stat.icon}</div>
     
                   <div className={`text-3xl md:text-4xl ${stat.class} font-bold  mb-1`}>
                    <CountUp 
       start={0} 
       end={stat.number} 
       duration={2} 
       suffix={stat.suffix} 
       enableScrollSpy 
       scrollSpyOnce={true} 
     />
                   </div>
     
                   {/* النص */}
                   <div className="text-gray-600 font-medium">{stat.label}</div>
                 </div>
               ))}
             </div>
           </div>
         </section>

        {/* CTA */}
        <motion.div 
          variants={itemVariants}
          className='text-center mt-12'
        >
          <p className='text-gray-600 mb-6 text-lg'>
            انضم إلى قائمة عملائنا الراضين وابدأ مشروعك القادم معنا
          </p>
          <motion.button 
          onClick={()=>{router.push("/ContactPage")}}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition duration-300 shadow-lg flex items-center gap-2 mx-auto'
          >
            🚀 ابدأ مشروعك الآن
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default TestimonialsSection;