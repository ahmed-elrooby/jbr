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
    return `https://jbrdigital.runasp.net${filePath}`;
  };

  // العملاء المميزين
  const featuredClients = clients?.filter(client => client.featured) || [];

  // التقييم النجمي
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      index < rating ? 
        <FaStar key={index} className="text-sm text-yellow-400" /> : 
        <FaRegStar key={index} className="text-sm text-gray-300" />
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
    <div className="min-h-screen pt-20 bg-gradient-to-br from-gray-50 to-blue-50">
      
      <section className="relative py-16 overflow-hidden text-white md:py-24 bg-gradient-to-l from-blue-600 to-indigo-700">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 bg-white rounded-full w-72 h-72 mix-blend-overlay filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 bg-white rounded-full w-72 h-72 mix-blend-overlay filter blur-xl animate-pulse animation-delay-2000"></div>
        </div>
        
       <div className='grid items-center justify-between grid-cols-1 gap-3 md:grid-cols-2'>
         <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6">
          <div className="text-center">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              عملاؤنا <span className="text-yellow-300">🤝</span>
            </h1>
            <p className="max-w-3xl mx-auto mb-8 text-xl md:text-2xl opacity-90">
              نفتخر بشراكاتنا الناجحة مع أبرز الشركات في المنطقة
            </p>
            <div className="w-24 h-1 mx-auto bg-yellow-400 rounded-full"></div>
          </div>
        </div>
        <div>
            <Lottie animationData={clientsLotties} loop={true} />
        </div>
       </div>
      </section>

      <section className="py-16 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-6 text-center transition-all duration-300 border border-gray-100 shadow-sm bg-gradient-to-br from-white to-gray-50 rounded-2xl hover:shadow-md"
            >
              <div className="mb-2 text-3xl">{stat.icon}</div>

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
              <div className="font-medium text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>


      {/* آراء العملاء */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="max-w-6xl px-4 mx-auto sm:px-6">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-800 md:text-4xl">
                ماذا يقول عملاؤنا؟ <span className="text-blue-600">💬</span>
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-gray-600">
                آراء وتقييمات عملائنا الكرام هي شهادتنا الحقيقية على جودة العمل
              </p>
            </div>

            <div className="p-8 bg-white border border-gray-100 shadow-lg rounded-2xl">
              <div className="mb-8 text-center">
                <FaQuoteRight className="mx-auto mb-4 text-4xl text-blue-600" />
                
                <div className="relative h-48">
                  {clients.map((client, index) => (
                    <div
                      key={client.id}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        index === activeTestimonial ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <p className="mb-6 text-xl leading-relaxed text-center text-gray-700">
                        "{client.testimonial}"
                      </p>
                      <div className="flex items-center justify-center gap-4">
                      
                          <h4 className="font-bold text-gray-800">{client.name}</h4>
                      
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 transition-colors bg-gray-100 rounded-full hover:bg-gray-200"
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
          <div className="px-4 mx-auto max-w-7xl sm:px-6">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-800 md:text-4xl">
                عملاؤنا المميزون <span className="text-yellow-500">⭐</span>
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-gray-600">
                مجموعة مختارة من أبرز شركائنا في النجاح
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredClients.map(client => (
                <div 
                  key={client.id}
                  className="p-6 transition-all duration-300 border border-gray-100 shadow-lg bg-gradient-to-br from-white to-gray-50 rounded-2xl hover:shadow-xl group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    {client.logo ? (
                      <div className="w-16 h-16 p-2 bg-blue-400 border border-gray-200 rounded-xl">
                        <img 
                          src={getImageUrl(client.logo)} 
                          alt={client.name}
                          className="object-contain w-full h-full rounded-lg"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-16 h-16 text-lg font-bold text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                        {client.name.split(' ').map(word => word[0]).join('')}
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800">{client.name}</h3>
                      <p className="text-sm text-gray-600">{client.industry}</p>
                    </div>
                  </div>
                  
                  <p className="mb-4 leading-relaxed text-gray-700">{client.description}</p>
                  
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
        <div className="px-4 mx-auto max-w-7xl sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-800 md:text-4xl">
              جميع عملائنا <span className="text-blue-600">🏢</span>
            </h2>
            <p className="text-lg text-gray-600">
              استعرض قائمة كاملة بعملائنا الكرام في مختلف القطاعات
            </p>
          </div>

          {/* شبكة العملاء */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {clients?.map(client => (
              <div 
                key={client.id}
                className="p-5 text-center transition-all duration-300 transform bg-white border border-gray-100 shadow-md rounded-2xl hover:shadow-lg hover:-translate-y-1 group"
              >
                {/* اللوجو */}
                {client.logo ? (
                  <div className="w-20 h-20 p-1 mx-auto mb-4 transition-transform duration-300 bg-blue-500 border border-gray-200 rounded-full group-hover:scale-110">
                    <img 
                      src={getImageUrl(client.logo)} 
                      alt={client.name}
                      className="object-contain w-full h-full rounded-full"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 text-xl font-bold text-white transition-transform duration-300 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 group-hover:scale-110">
                    {client.name.split(' ').map(word => word[0]).join('')}
                  </div>
                )}
                
                <h3 className="mb-2 text-lg font-bold text-gray-800">{client.name}</h3>
                <p className="mb-3 text-sm text-gray-600 line-clamp-2">{client.description}</p>
                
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
                <div className="pt-4 mt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">منذ {client.since}</span>
                    <span className="font-medium text-blue-600">{client.projects} مشروع</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* رسالة عدم وجود عملاء */}
          {(!clients || clients.length === 0) && (
            <div className="py-12 text-center">
              <div className="mb-4 text-6xl">👥</div>
              <h3 className="mb-2 text-xl font-bold text-gray-700">لا توجد عملاء حالياً</h3>
              <p className="text-gray-500">سيتم إضافة العملاء قريباً</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center text-white bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl px-4 mx-auto sm:px-6">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            انضم إلى عملائنا الناجحين <span className="text-yellow-300">🚀</span>
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-xl opacity-90">
            كن التالي في قائمة عملائنا المميزين وابدأ رحلة النجاح مع فريق محترف
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="flex items-center gap-2 px-8 py-3 font-bold text-blue-600 transition-all duration-300 transform bg-white shadow-lg hover:bg-gray-100 rounded-xl hover:scale-105">
              ابدأ مشروعك الآن
              <FaArrowRight />
            </button>
            <button className="flex items-center gap-2 px-8 py-3 font-bold text-white transition-all duration-300 transform bg-transparent border-2 border-white hover:bg-white hover:text-blue-600 rounded-xl hover:scale-105">
              <FaHeart /> اطلب استشارة مجانية
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientsPage;