"use client"
import Lottie from 'lottie-react';
import React, { useContext, useState, useEffect } from 'react';
import { FaQuoteRight, FaStar, FaRegStar, FaIndustry, FaGlobe, FaHeart, FaArrowRight, FaPlay, FaPause } from 'react-icons/fa';
import clientsLotties from "../../images/clients.json"
import { contextdata } from '@/Provider/Context';
import CountUp from "react-countup";

const ClientsPage = () => {
  const { testimonials, clients } = useContext(contextdata)
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const getImageUrl = (filePath) => {
    if (!filePath) return null;
    if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
      return filePath;
    }
    return `http://192.168.1.25:5070${filePath}`;
  };

  // العملاء المميزين
  const featuredClients = clients?.filter(client => client.featured) || [];

  // التقييم النجمي
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      index < rating ? 
        <FaStar key={index} className="text-yellow-400 text-sm" /> : 
        <FaRegStar key={index} className="text-gray-300 text-sm" />
    ));
  };

const stats = [
  { number: 50, label: 'عميل راضي', class: "text-green-700", icon: '😊', suffix: '' },
  { number: 8, label: 'سنوات خبرة', class: "text-blue-500", icon: '🏆', suffix: '' },
  { number: 95, label: 'معدل الرضا', class: "text-yellow-500", icon: '⭐', suffix: '%' },
  { number: 12, label: 'جائزة تميز', class: "text-red-500", icon: '🎯', suffix: '' }
];

  useEffect(() => {
    if (!isPlaying || testimonials?.length === 0) return;

    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, testimonials]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20">
      
      <section className="relative py-16 md:py-24 bg-gradient-to-l from-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl animate-pulse animation-delay-2000"></div>
        </div>
        
       <div className='grid grid-cols-1 md:grid-cols-2 gap-3 items-center justify-between'>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              عملاؤنا <span className="text-yellow-300">🤝</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
              نفتخر بشراكاتنا الناجحة مع أبرز الشركات في المنطقة
            </p>
            <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          </div>
        </div>
        <div>
            <Lottie animationData={clientsLotties} loop={true} />
        </div>
       </div>
      </section>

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


      {/* آراء العملاء */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                ماذا يقول عملاؤنا؟ <span className="text-blue-600">💬</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                آراء وتقييمات عملائنا الكرام هي شهادتنا الحقيقية على جودة العمل
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="text-center mb-8">
                <FaQuoteRight className="text-4xl text-blue-600 mx-auto mb-4" />
                
                <div className="relative h-48">
                  {clients.map((client, index) => (
                    <div
                      key={client.id}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        index === activeTestimonial ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <p className="text-xl text-gray-700 leading-relaxed text-center mb-6">
                        "{client.testimonial}"
                      </p>
                      <div className="flex items-center justify-center gap-4">
                      
                          <h4 className="font-bold text-gray-800">{client.name}</h4>
                      
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center items-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  {isPlaying ? <FaPause /> : <FaPlay />}
                </button>
                
                {/* نقاط التنقل */}
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === activeTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* العملاء المميزين */}
      {featuredClients.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                عملاؤنا المميزون <span className="text-yellow-500">⭐</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                مجموعة مختارة من أبرز شركائنا في النجاح
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredClients.map(client => (
                <div 
                  key={client.id}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    {client.logo ? (
                      <div className="w-16 h-16 bg-blue-400 rounded-xl p-2 border border-gray-200">
                        <img 
                          src={getImageUrl(client.logo)} 
                          alt={client.name}
                          className="w-full h-full rounded-lg object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                        {client.name.split(' ').map(word => word[0]).join('')}
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800">{client.name}</h3>
                      <p className="text-gray-600 text-sm">{client.industry}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">{client.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <FaGlobe />
                      <span>{client.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>{client.projects} مشروع</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* جميع العملاء */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              جميع عملائنا <span className="text-blue-600">🏢</span>
            </h2>
            <p className="text-gray-600 text-lg">
              استعرض قائمة كاملة بعملائنا الكرام في مختلف القطاعات
            </p>
          </div>

          {/* شبكة العملاء */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clients?.map(client => (
              <div 
                key={client.id}
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 group text-center"
              >
                {/* اللوجو */}
                {client.logo ? (
                  <div className="w-20 h-20 bg-blue-500 rounded-full p-1 border border-gray-200 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src={getImageUrl(client.logo)} 
                      alt={client.name}
                      className="w-full h-full rounded-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    {client.name.split(' ').map(word => word[0]).join('')}
                  </div>
                )}
                
                <h3 className="text-lg font-bold text-gray-800 mb-2">{client.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{client.description}</p>
                
                {/* التقييم */}
                <div className="flex justify-center mb-3">
                  {renderStars(client.rating)}
                </div>

                {/* المعلومات */}
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center justify-center gap-2">
                    <FaIndustry className="text-blue-500" />
                    <span>{client.industry}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <FaGlobe className="text-green-500" />
                    <span>{client.location}</span>
                  </div>
                </div>

                {/* الإحصائيات */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">منذ {client.since}</span>
                    <span className="text-blue-600 font-medium">{client.projects} مشروع</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* رسالة عدم وجود عملاء */}
          {(!clients || clients.length === 0) && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">لا توجد عملاء حالياً</h3>
              <p className="text-gray-500">سيتم إضافة العملاء قريباً</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            انضم إلى عملائنا الناجحين <span className="text-yellow-300">🚀</span>
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            كن التالي في قائمة عملائنا المميزين وابدأ رحلة النجاح مع فريق محترف
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2">
              ابدأ مشروعك الآن
              <FaArrowRight />
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              <FaHeart /> اطلب استشارة مجانية
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientsPage;