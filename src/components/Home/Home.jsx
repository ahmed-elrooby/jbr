"use client"
import React, {useContext } from 'react'
import { FaChartLine, FaLaptopCode, FaPalette } from "react-icons/fa";
import { MdOutlinePhoneIphone } from "react-icons/md";
import TeamSection from '../Team/Team';
import ContactSection from '../ContactSection/ContactSection';
import { motion } from "framer-motion";
import { useRouter } from 'next/navigation';
import { contextdata } from '@/Provider/Context';
import ClientsSection from '../ClientSection/ClientSection';
import TestimonialsSection from '../Testimon/Testimon';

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
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

const slideInVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

const scaleVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

const Home = () => {
  const router = useRouter()
  const {projects}=useContext(contextdata)
  const getImageUrl = (filePath) => {
  if (!filePath) return null;

  if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
    return filePath;
  }

  return `https://jbrdigital.runasp.net${filePath}`;
};
 

  const services = [
    {id:0, icon: <FaLaptopCode />, title: "تصميم المواقع", desc: "نصمم مواقع ويب احترافية وجذابة وسهلة الاستخدام، متوافقة مع جميع الأجهزة ومحركات البحث."},
    {id:1, icon: <MdOutlinePhoneIphone />, title: "تطبيقات الموبايل", desc: "نطور تطبيقات موبايل مبتكرة لأنظمة iOS و Android تلبي احتياجات المستخدمين وتواكب أحدث التقنيات."},
    {id:2, icon: <FaPalette />, title: "تصميم الجرافيك", desc: "نقدم حلول تصميم جرافيك إبداعية تشمل الهوية البصرية، الشعارات، المواد التسويقية والمزيد."},
    {id:3, icon: <FaChartLine />, title: "التسويق الرقمي", desc: "نطور استراتيجيات تسويق رقمي فعالة لزيادة الوعي بالعلامة التجارية وجذب العملاء المحتملين."},
    {id:4, icon: <FaLaptopCode />, title: "تصميم المواقع", desc: "نصمم مواقع ويب احترافية وجذابة وسهلة الاستخدام، متوافقة مع جميع الأجهزة ومحركات البحث."},
    {id:5, icon: <MdOutlinePhoneIphone />, title: "تطبيقات الموبايل", desc: "نطور تطبيقات موبايل مبتكرة لأنظمة iOS و Android تلبي احتياجات المستخدمين وتواكب أحدث التقنيات."},
    {id:6, icon: <FaPalette />, title: "تصميم الجرافيك", desc: "نقدم حلول تصميم جرافيك إبداعية تشمل الهوية البصرية، الشعارات، المواد التسويقية والمزيد."},
    {id:7, icon: <FaChartLine />, title: "التسويق الرقمي", desc: "نطور استراتيجيات تسويق رقمي فعالة لزيادة الوعي بالعلامة التجارية وجذب العملاء المحتملين."},
  ]

  return (
    <>
      <section className='relative h-screen pt-24 pb-20 mt-20 overflow-hidden text-white hero-bg md:py-32'>
        <div className='absolute inset-0 z-0 bg-gradient-to-r from-primary/80 to-secondary/80'></div>
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className='relative z-10 px-4 mx-auto text-center max-w-7xl'
        >
          <motion.h1 
            variants={itemVariants}
            className='mb-6 text-4xl font-bold md:text-6xl'
          >
            نحن نبني مستقبلك الرقمي 🚀
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className='max-w-3xl mx-auto mb-8 text-xl leading-relaxed md:text-2xl'
          >
            شركة رائدة في تصميم المواقع الإلكترونية، تطبيقات الموبايل، الجرافيك والتسويق الرقمي ✨
          </motion.p>
          <motion.div 
            variants={itemVariants}
            className='flex flex-wrap items-center justify-center gap-4'
          >
            <motion.button 
              onClick={()=>{router.push("/MyprojectsPage")}}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='bg-[#f59e0b] hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg flex items-center gap-2'
            >
              📂 مشاريعنا
            </motion.button>
            <motion.button 
              onClick={()=>{router.push("/ContactPage")}}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='flex items-center gap-2 px-8 py-3 font-bold transition duration-300 bg-transparent border-2 border-white rounded-lg hover:bg-white hover:text-primary'
            >
              📞 اتصل بنا
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className='absolute transform -translate-x-1/2 bottom-10 left-1/2'
        >
          <div className='flex justify-center w-6 h-10 border-2 border-white rounded-full'>
            <div className='w-1 h-3 mt-2 bg-white rounded-full'></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className='relative -mt-1 bg-gradient-to-b from-primary to-white'>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className='px-4 pt-0 -mt-1 md:px-8'
        >
          <div className='mx-auto max-w-7xl'>
            <motion.div variants={itemVariants} className='pt-8 mb-12 text-center'>
              <h1 className='mb-4 text-3xl font-bold md:text-4xl text-secondary'>من نحن 👥</h1>
              <div className='w-24 h-1 bg-[#f59e0b] mx-auto'></div>
            </motion.div>
            
            <div className='grid items-center grid-cols-1 gap-10 pb-16 md:grid-cols-2'>
              <motion.div 
                variants={slideInVariants}
                className='order-2 md:order-1'
              >
                <h3 className='mb-4 text-2xl font-bold text-secondary'>شركتنا في السعودية ومصر 🏢</h3>
                <p className='mb-4 leading-relaxed text-gray-700'>
                  نحن شركة رائدة في مجال التكنولوجيا والتصميم، مقرنا الرئيسي في بني سويف، مصر، ولدينا فروع في المملكة العربية السعودية. تأسست شركتنا عام 2024 بهدف تقديم حلول رقمية متكاملة للشركات والأفراد. 💼
                </p>
                <p className='mb-6 leading-relaxed text-gray-700'>
                  نحن نؤمن بأن التصميم الجيد والتكنولوجيا المتطورة يمكن أن يحدثا فرقًا كبيرًا في نجاح أي مشروع. لذلك نعمل دائمًا على تقديم أفضل الحلول التقنية التي تلبي احتياجات عملائنا وتتجاوز توقعاتهم. 🎯
                </p>
                
                <motion.div 
                  variants={containerVariants}
                  className='grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2'
                >
                  {['فريق محترف 👨‍💻', 'جودة عالية 🏆', 'دعم فني مستمر 🛠️', 'أسعار تنافسية 💰'].map((item, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                      className='flex items-center gap-2 font-medium text-secondary'
                    >
                      <span className='bg-[#f59e0b] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm'>✅</span>
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </motion.div>
                
                <motion.button 
                              onClick={()=>{router.push("/ContactPage")}}

                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className='flex items-center gap-2 px-8 py-3 font-bold text-white transition duration-300 rounded-lg shadow-md bg-primary hover:bg-secondary'
                >
                  💬 تواصل معنا
                </motion.button>
              </motion.div>
              
              <motion.div 
                variants={scaleVariants}
                className="relative order-1 w-full h-64 overflow-hidden shadow-xl rounded-xl md:h-96 md:order-2"
              >
                <div className="absolute inset-0 z-10 w-full bg-gradient-to-r from-primary to-secondary opacity-20"></div>
                <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-primary to-secondary ">
<video src="/jbr.mp4" className='z-10 object-cover w-full h-full' controls></video>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className='w-[95%] mx-auto px-4 py-16 bg-white'>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className='my-8 text-center'
        >
          <motion.h2 variants={itemVariants} className='mb-4 text-3xl font-bold md:text-4xl text-secondary'>خدماتنا 🛠️</motion.h2>
          <motion.p variants={itemVariants} className='max-w-2xl mx-auto text-gray-600'>
            نقدم مجموعة متكاملة من الخدمات الرقمية لمساعدة شركتك على النمو والازدهار في العصر الرقمي 📈
          </motion.p>
          <motion.div variants={itemVariants} className='w-24 h-1 bg-[#f59e0b] rounded-lg mx-auto mt-4'></motion.div>
        </motion.div>
        
        <div className='logos'>
          <div className='logos-slide'>
            {services.map((service, index) => (
             <motion.div
  key={service.id}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: index * 0.15 }}
  whileHover={{ 
    scale: 1.07,
    y: -8,
    boxShadow: "0px 20px 30px rgba(0, 0, 0, 0.1)",
    transition: { duration: 0.3 }
  }}
  className="bg-white flex flex-col items-center justify-center max-w-[380px] rounded-2xl shadow-md p-8 border border-gray-200 hover:border-primary cursor-pointer"
>
  <motion.div 
    whileHover={{ rotate: 360 }}
    transition={{ duration: 0.6, ease: "easeInOut" }}
    className="flex items-center justify-center w-24 h-24 mb-5 text-3xl text-white rounded-full shadow-xl bg-gradient-to-br from-primary to-secondary"
  >
    {service.icon}
  </motion.div>
  <h3 className="mb-3 text-2xl font-extrabold text-center text-secondary">{service.title}</h3>
  <p className="text-base leading-relaxed text-center text-gray-700">{service.desc}</p>
</motion.div>

            ))}
          </div>
        </div>
      </section>
      <TestimonialsSection/>
      {/* Projects Section */}
    <section className='px-4 py-16 bg-gray-50'>
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={containerVariants}
    className='mx-auto max-w-7xl'
  >
    <motion.div variants={itemVariants} className='mb-12 text-center'>
      <h2 className='mb-4 text-3xl font-bold md:text-4xl text-secondary'>مشاريعنا 🎨</h2>
      <p className='max-w-2xl mx-auto text-lg text-gray-600'>استعرض بعضًا من مشاريعنا الناجحة التي نفخر بها ونفتخر بشراكتنا مع عملائنا 🤝</p>
      <span className='w-24 h-1 block bg-[#f59e0b] mx-auto mt-4'></span>
    </motion.div>
    
    <motion.div 
      variants={containerVariants}
      className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'
    >
      {projects?.slice(0, 8).map((item) => (
        <motion.div
          key={item.id}
          variants={itemVariants}
          whileHover={{ 
            y: -10,
            transition: { duration: 0.3 }
          }}
          className='overflow-hidden transition-all duration-300 bg-white shadow-lg cursor-pointer rounded-xl hover:shadow-2xl'
          onClick={() => router.push(`/MyprojectsPage/${item.id}`)}
        >
          <motion.div 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className='relative overflow-hidden'
          >
            <img 
              src={getImageUrl(item?.imageUrl)} 
              alt={item?.title} 
              className='object-cover w-full h-48 rounded-t-xl' 
            />
            {/* بادج نوع المشروع */}
            <div className='absolute flex items-center gap-1 px-3 py-1 text-sm font-medium text-gray-700 rounded-full top-3 left-3 bg-white/90 backdrop-blur-sm'>
              {item.projectType === 'Graphic design' && '🎨'}
              {item.projectType === 'Web Development' && '💻'}
              {item.projectType === 'Mobile App' && '📱'}
              <span className='text-xs'>
                {item.projectType === 'Graphic design' ? 'تصميم' : 
                 item.projectType === 'Web Development' ? 'ويب' : 
                 item.projectType === 'Mobile App' ? 'موبايل' : item.projectType}
              </span>
            </div>
          </motion.div>
          <div className='p-6'>
            <h3 className='mb-2 text-xl font-bold text-center text-secondary'>{item?.title}</h3>
            <p className='leading-relaxed text-center text-gray-600 line-clamp-2'>{item?.description}</p>
            
            {/* التقنيات المستخدمة */}
            <div className='flex flex-wrap justify-center gap-1 mt-4'>
              {item.technologies?.split(',').slice(0, 2).map((tech, index) => (
                <span 
                  key={index}
                  className='px-2 py-1 text-xs font-medium text-blue-700 rounded-md bg-blue-50'
                >
                  {tech.trim()}
                </span>
              ))}
              {item.technologies?.split(',').length > 2 && (
                <span className='px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-md'>
                  +{item.technologies.split(',').length - 2}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
    
    <motion.div 
      variants={itemVariants}
      className='mt-12 text-center'
    >
      <motion.button 
        onClick={() => router.push("/MyprojectsPage")}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className='flex items-center gap-2 px-8 py-3 mx-auto font-bold text-white transition duration-300 rounded-lg shadow-md bg-primary hover:bg-secondary'
      >
        📁 عرض جميع المشاريع
      </motion.button>
    </motion.div>
  </motion.div>
</section>

      {/* Clients Section */}
      <section className='px-6 py-6 bg-gray-50'>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className='mb-12 text-center'
        >
         
        </motion.div>
        
<ClientsSection/>

      </section>

      <TeamSection/>
      
      <section className='px-6 pb-16'>
        <ContactSection/>
      </section>
    </>
  )
}

export default Home