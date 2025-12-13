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

  return `http://192.168.1.25:5070${filePath}`;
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
      <section className='hero-bg h-screen text-white mt-20 pt-24 pb-20 md:py-32 relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/80 z-0'></div>
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className='max-w-7xl mx-auto px-4 text-center relative z-10'
        >
          <motion.h1 
            variants={itemVariants}
            className='text-4xl md:text-6xl font-bold mb-6'
          >
            نحن نبني مستقبلك الرقمي 🚀
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className='text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed'
          >
            شركة رائدة في تصميم المواقع الإلكترونية، تطبيقات الموبايل، الجرافيك والتسويق الرقمي ✨
          </motion.p>
          <motion.div 
            variants={itemVariants}
            className='flex justify-center items-center gap-4 flex-wrap'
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
              className='bg-transparent border-2 border-white hover:bg-white hover:text-primary font-bold py-3 px-8 rounded-lg transition duration-300 flex items-center gap-2'
            >
              📞 اتصل بنا
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className='absolute bottom-10 left-1/2 transform -translate-x-1/2'
        >
          <div className='w-6 h-10 border-2 border-white rounded-full flex justify-center'>
            <div className='w-1 h-3 bg-white rounded-full mt-2'></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className='relative bg-gradient-to-b from-primary to-white -mt-1'>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className='pt-0 px-4 md:px-8 -mt-1'
        >
          <div className='max-w-7xl mx-auto'>
            <motion.div variants={itemVariants} className='text-center mb-12 pt-8'>
              <h1 className='text-3xl md:text-4xl font-bold text-secondary mb-4'>من نحن 👥</h1>
              <div className='w-24 h-1 bg-[#f59e0b] mx-auto'></div>
            </motion.div>
            
            <div className='grid items-center gap-10 grid-cols-1 md:grid-cols-2 pb-16'>
              <motion.div 
                variants={slideInVariants}
                className='order-2 md:order-1'
              >
                <h3 className='text-2xl font-bold text-secondary mb-4'>شركتنا في السعودية ومصر 🏢</h3>
                <p className='text-gray-700 mb-4 leading-relaxed'>
                  نحن شركة رائدة في مجال التكنولوجيا والتصميم، مقرنا الرئيسي في بني سويف، مصر، ولدينا فروع في المملكة العربية السعودية. تأسست شركتنا عام 2024 بهدف تقديم حلول رقمية متكاملة للشركات والأفراد. 💼
                </p>
                <p className='text-gray-700 mb-6 leading-relaxed'>
                  نحن نؤمن بأن التصميم الجيد والتكنولوجيا المتطورة يمكن أن يحدثا فرقًا كبيرًا في نجاح أي مشروع. لذلك نعمل دائمًا على تقديم أفضل الحلول التقنية التي تلبي احتياجات عملائنا وتتجاوز توقعاتهم. 🎯
                </p>
                
                <motion.div 
                  variants={containerVariants}
                  className='grid gap-4 grid-cols-1 sm:grid-cols-2 mb-6'
                >
                  {['فريق محترف 👨‍💻', 'جودة عالية 🏆', 'دعم فني مستمر 🛠️', 'أسعار تنافسية 💰'].map((item, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                      className='flex items-center gap-2 text-secondary font-medium'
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
                  className='bg-primary hover:bg-secondary text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-md flex items-center gap-2'
                >
                  💬 تواصل معنا
                </motion.button>
              </motion.div>
              
              <motion.div 
                variants={scaleVariants}
                className="relative rounded-xl overflow-hidden shadow-xl w-full h-64 md:h-96 order-1 md:order-2"
              >
                <div className="absolute w-full inset-0 bg-gradient-to-r from-primary to-secondary opacity-20 z-10"></div>
                <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center  ">
<video src="/jbr.mp4" className='z-10 h-full w-full object-cover' controls></video>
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
          className='text-center my-8'
        >
          <motion.h2 variants={itemVariants} className='text-3xl md:text-4xl font-bold text-secondary mb-4'>خدماتنا 🛠️</motion.h2>
          <motion.p variants={itemVariants} className='text-gray-600 max-w-2xl mx-auto'>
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
    className="bg-gradient-to-br from-primary to-secondary rounded-full w-24 h-24 flex items-center justify-center text-white mb-5 text-3xl shadow-xl"
  >
    {service.icon}
  </motion.div>
  <h3 className="text-2xl font-extrabold text-secondary mb-3 text-center">{service.title}</h3>
  <p className="text-gray-700 leading-relaxed text-center text-base">{service.desc}</p>
</motion.div>

            ))}
          </div>
        </div>
      </section>
      <TestimonialsSection/>
      {/* Projects Section */}
    <section className='py-16 px-4 bg-gray-50'>
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={containerVariants}
    className='max-w-7xl mx-auto'
  >
    <motion.div variants={itemVariants} className='text-center mb-12'>
      <h2 className='text-3xl md:text-4xl font-bold text-secondary mb-4'>مشاريعنا 🎨</h2>
      <p className='text-gray-600 max-w-2xl mx-auto text-lg'>استعرض بعضًا من مشاريعنا الناجحة التي نفخر بها ونفتخر بشراكتنا مع عملائنا 🤝</p>
      <span className='w-24 h-1 block bg-[#f59e0b] mx-auto mt-4'></span>
    </motion.div>
    
    <motion.div 
      variants={containerVariants}
      className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
    >
      {projects?.slice(0, 8).map((item) => (
        <motion.div
          key={item.id}
          variants={itemVariants}
          whileHover={{ 
            y: -10,
            transition: { duration: 0.3 }
          }}
          className='bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer'
          onClick={() => router.push(`/MyprojectsPage/${item.id}`)}
        >
          <motion.div 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className='overflow-hidden relative'
          >
            <img 
              src={getImageUrl(item?.imageUrl)} 
              alt={item?.title} 
              className='w-full h-48 object-cover rounded-t-xl' 
            />
            {/* بادج نوع المشروع */}
            <div className='absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700 flex items-center gap-1'>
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
            <h3 className='text-xl font-bold text-secondary mb-2 text-center'>{item?.title}</h3>
            <p className='text-gray-600 text-center leading-relaxed line-clamp-2'>{item?.description}</p>
            
            {/* التقنيات المستخدمة */}
            <div className='mt-4 flex flex-wrap gap-1 justify-center'>
              {item.technologies?.split(',').slice(0, 2).map((tech, index) => (
                <span 
                  key={index}
                  className='bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-xs font-medium'
                >
                  {tech.trim()}
                </span>
              ))}
              {item.technologies?.split(',').length > 2 && (
                <span className='bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-medium'>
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
      className='text-center mt-12'
    >
      <motion.button 
        onClick={() => router.push("/MyprojectsPage")}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className='bg-primary hover:bg-secondary text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-md flex items-center gap-2 mx-auto'
      >
        📁 عرض جميع المشاريع
      </motion.button>
    </motion.div>
  </motion.div>
</section>

      {/* Clients Section */}
      <section className='py-6 px-6 bg-gray-50'>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className='text-center mb-12'
        >
         
        </motion.div>
        
<ClientsSection/>

      </section>

      <TeamSection/>
      
      <section className='pb-16 px-6'>
        <ContactSection/>
      </section>
    </>
  )
}

export default Home