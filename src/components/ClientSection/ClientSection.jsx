"use client"
import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { contextdata } from '@/Provider/Context';
import { useRouter } from 'next/navigation';

const ClientsSection = () => {
  const { clients } = useContext(contextdata);
  const router = useRouter()
  const [selectedClient, setSelectedClient] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' أو 'slider'

  // تصفية البيانات المكررة
  const uniqueClients = clients ? clients.filter((client, index, self) => 
    index === self.findIndex(c => c.id === client.id)
  ) : [];

  const getImageUrl = (filePath) => {
    if (!filePath) return null;
    
    if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
      return filePath;
    }

    const formattedPath = filePath.startsWith('/') ? filePath : `/${filePath}`;
    return `http://192.168.1.25:5070${formattedPath}`;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  // عرض تفاصيل العميل
  const openClientDetails = (client) => {
    setSelectedClient(client);
  };

  const closeClientDetails = () => {
    setSelectedClient(null);
  };

  // عرض الشبكة
  const renderGridView = () => (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 "
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {uniqueClients.map((client) => (
        <motion.div
          key={client.id}
          variants={itemVariants}
          whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
          className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer border border-gray-100"
          onClick={() => openClientDetails(client)}
        >
          <div className="p-6 flex flex-col items-center text-center h-full">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 overflow-hidden">
              {client?.logo ? (
                <img 
                  src={getImageUrl(client.logo)} 
                  alt={client.name} 
                  className="max-w-full max-h-full rounded-full object-contain p-1" 
                />
              ) : (
                <span className="text-white font-bold text-xl">
                  {client.name?.charAt(0) || 'C'}
                </span>
              )}
            </div>
            
            <h3 className="text-lg font-bold text-secondary mb-2">{client.name}</h3>
            
            <p className="text-gray-600 text-sm line-clamp-2 flex-grow">
              {client.description}
            </p>
            
           
          </div>
        </motion.div>
      ))}
    </motion.div>
  );

  // عرض السلايدر
  const renderSliderView = () => {
    // مضاعفة القائمة لعمل تأثير سلس متكرر
    const doubled = uniqueClients ? [...uniqueClients, ...uniqueClients] : [];

    return (
      <div className="logos w-full mx-auto mt-8">
        <motion.div 
          className="logo-slide flex space-x-6 overflow-hidden"
          animate={{
            x: [0, -((uniqueClients?.length || 0) * 288)] // 288px هو العرض التقريبي لكل كارد
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear"
            }
          }}
        >
          {doubled.map((client, index) => (
            <motion.div
              key={`${client.id}-${index}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center h-48 min-w-[256px] flex-shrink-0 cursor-pointer border border-gray-100"
              onClick={() => openClientDetails(client)}
            >
              <div className="text-center">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="h-16 w-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-3 overflow-hidden"
                >
                  {client?.logo ? (
                    <img 
                      src={getImageUrl(client.logo)} 
                      alt={client.name} 
                      className="max-w-full rounded-full max-h-full object-contain p-1" 
                    />
                  ) : (
                    <span className="text-white font-bold text-lg">
                      {client.name?.charAt(0) || 'C'}
                    </span>
                  )}
                </motion.div>
                <span className="text-secondary font-semibold block">{client.name}</span>
                
                {/* عرض الوصف إذا موجود */}
                {client.description && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    whileHover={{ opacity: 1, height: 'auto' }}
                    className="text-gray-500 text-xs mt-2 overflow-hidden line-clamp-2"
                  >
                    {client.description}
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <section className="py-16 px-6 bg-gray-50">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="text-center mb-12"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-3xl md:text-4xl font-bold text-secondary mb-4"
        >
          عملاؤنا 
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block ml-2"
          >
            🤝
          </motion.span>
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-gray-600 max-w-2xl mx-auto"
        >
          نفتخر بشراكتنا مع أبرز الشركات والمؤسسات الرائدة في السوق
        </motion.p>
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-24 h-1 bg-[#f59e0b] mx-auto block mt-4"
        ></motion.span>

        {/* أزرار تبديل طريقة العرض */}
        <motion.div 
          className="flex justify-center gap-4 mt-6 space-x-4"
          variants={itemVariants}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-lg font-medium ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            عرض شبكي
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('slider')}
            className={`px-4 py-2 rounded-lg font-medium ${viewMode === 'slider' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            عرض متحرك
          </motion.button>
        </motion.div>
      </motion.div>

      {viewMode === 'grid' ? renderGridView() : renderSliderView()}

      {selectedClient && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeClientDetails}
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-secondary">{selectedClient.name}</h3>
              <button 
                onClick={closeClientDetails}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
            </div>
            
            <div className="flex flex-col items-center mb-6">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 overflow-hidden">
                
                  <img 
                    src={getImageUrl(selectedClient.logo)} 
                    alt={selectedClient.name} 
                    className="max-w-full max-h-full rounded-full object-contain p-2" 
                  />
               
              </div>
              
              <p className="text-gray-600 text-center mb-4">
                {selectedClient.description}
              </p>
            </div>
            
            <div className="flex justify-center gap-3 space-x-4">
              {selectedClient.website && (
                <motion.a
                  href={selectedClient.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white px-4 py-2 rounded font-medium"
                >
                  زيارة الموقع
                </motion.a>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeClientDetails}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded font-medium"
              >
                إغلاق
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mt-12"
      >
        <motion.p 
          className="text-gray-600 mb-4"
          animate={{ 
            scale: [1, 1.02, 1] 
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity 
          }}
        >
          🚀 هل تريد أن تكون التالي؟
        </motion.p>
        <motion.button 
          onClick={()=>{router.push("/ContactPage")}}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors duration-300 font-semibold"
        >
          انضم إلى عملائنا
        </motion.button>
      </motion.div>
    </section>
  );
};

export default ClientsSection;