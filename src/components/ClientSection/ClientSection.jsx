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
    return `https://jbrdigital.runasp.net${formattedPath}`;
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
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 "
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
          className="overflow-hidden bg-white border border-gray-100 shadow-md cursor-pointer rounded-xl"
          onClick={() => openClientDetails(client)}
        >
          <div className="flex flex-col items-center h-full p-6 text-center">
            <div className="flex items-center justify-center w-20 h-20 mb-4 overflow-hidden rounded-full bg-gradient-to-br from-primary to-secondary">
              {client?.logo ? (
                <img 
                  src={getImageUrl(client.logo)} 
                  alt={client.name} 
                  className="object-contain max-w-full max-h-full p-1 rounded-full" 
                />
              ) : (
                <span className="text-xl font-bold text-white">
                  {client.name?.charAt(0) || 'C'}
                </span>
              )}
            </div>
            
            <h3 className="mb-2 text-lg font-bold text-secondary">{client.name}</h3>
            
            <p className="flex-grow text-sm text-gray-600 line-clamp-2">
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
      <div className="w-full mx-auto mt-8 logos">
        <motion.div 
          className="flex space-x-6 overflow-hidden logo-slide"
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
                  className="flex items-center justify-center w-16 h-16 mx-auto mb-3 overflow-hidden rounded-full bg-gradient-to-br from-primary to-secondary"
                >
                  {client?.logo ? (
                    <img 
                      src={getImageUrl(client.logo)} 
                      alt={client.name} 
                      className="object-contain max-w-full max-h-full p-1 rounded-full" 
                    />
                  ) : (
                    <span className="text-lg font-bold text-white">
                      {client.name?.charAt(0) || 'C'}
                    </span>
                  )}
                </motion.div>
                <span className="block font-semibold text-secondary">{client.name}</span>
                
                {/* عرض الوصف إذا موجود */}
                {client.description && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    whileHover={{ opacity: 1, height: 'auto' }}
                    className="mt-2 overflow-hidden text-xs text-gray-500 line-clamp-2"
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
    <section className="px-6 py-16 bg-gray-50">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="mb-12 text-center"
      >
        <motion.h2 
          variants={itemVariants}
          className="mb-4 text-3xl font-bold md:text-4xl text-secondary"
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
          className="max-w-2xl mx-auto text-gray-600"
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
          onClick={closeClientDetails}
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md p-6 bg-white shadow-xl rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold text-secondary">{selectedClient.name}</h3>
              <button 
                onClick={closeClientDetails}
                className="text-xl text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="flex flex-col items-center mb-6">
              <div className="flex items-center justify-center w-24 h-24 mb-4 overflow-hidden rounded-full bg-gradient-to-br from-primary to-secondary">
                
                  <img 
                    src={getImageUrl(selectedClient.logo)} 
                    alt={selectedClient.name} 
                    className="object-contain max-w-full max-h-full p-2 rounded-full" 
                  />
               
              </div>
              
              <p className="mb-4 text-center text-gray-600">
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
                  className="px-4 py-2 font-medium text-white rounded bg-primary"
                >
                  زيارة الموقع
                </motion.a>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeClientDetails}
                className="px-4 py-2 font-medium text-gray-700 bg-gray-200 rounded"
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
        className="mt-12 text-center"
      >
        <motion.p 
          className="mb-4 text-gray-600"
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
          className="px-6 py-2 font-semibold text-white transition-colors duration-300 rounded-lg bg-primary hover:bg-secondary"
        >
          انضم إلى عملائنا
        </motion.button>
      </motion.div>
    </section>
  );
};

export default ClientsSection;