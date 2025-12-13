"use client"
import Lottie from 'lottie-react';
import React, { useContext, useState } from 'react';
import { FaFilter, FaSearch, FaCalendarAlt, FaArrowRight, FaPalette, FaCode, FaMobile, FaDesktop } from 'react-icons/fa';
import projectsLottie from "../../images/projects.json"
import { contextdata } from '@/Provider/Context';
import { useRouter } from 'next/navigation';

const ProjectsPage = () => {
  const { projects } = useContext(contextdata);
  const router = useRouter()
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getImageUrl = (filePath) => {
    if (!filePath) return null;

    if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
      return filePath;
    }

    return `https://jbrdigital.runasp.net${filePath}`;
  };

  // التصنيفات المعدلة بناءً على الـ response الجديد
  const categories = [
    { id: 'all', name: 'جميع المشاريع', count: projects?.length || 0, icon: '📁' },
    { id: 'Graphic design', name: 'تصميم جرافيك', count: projects?.filter(p => p.projectType === 'Graphic design').length || 0, icon: '🎨' },
    { id: 'Web Development', name: 'تطوير الويب', count: projects?.filter(p => p.projectType === 'Web Development').length || 0, icon: '💻' },
    { id: 'Mobile App', name: 'تطبيقات الموبايل', count: projects?.filter(p => p.projectType === 'Mobile App').length || 0, icon: '📱' }
  ];

  // تصفية المشاريع
  const filteredProjects = projects?.filter(project => {
    const matchesCategory = activeFilter === 'all' || project.projectType === activeFilter;
    const matchesSearch = project.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  }) || [];

  // المشاريع المميزة (يمكن إضافتها لاحقاً إذا كان في حقل featured في الـ response)
  const featuredProjects = projects?.filter(project => project.featured) || [];

  // دالة لتحويل التاريخ
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // دالة للحصول على أيقونة التصنيف
  const getCategoryIcon = (projectType) => {
    switch (projectType) {
      case 'Graphic design':
        return <FaPalette className="text-purple-500" />;
      case 'Web Development':
        return <FaCode className="text-blue-500" />;
      case 'Mobile App':
        return <FaMobile className="text-green-500" />;
      default:
        return <FaDesktop className="text-gray-500" />;
    }
  };

  // دالة للحصول على لون التصنيف
  const getCategoryColor = (projectType) => {
    switch (projectType) {
      case 'Graphic design':
        return 'from-purple-500 to-pink-500';
      case 'Web Development':
        return 'from-blue-500 to-cyan-500';
      case 'Mobile App':
        return 'from-green-500 to-emerald-500';
      default:
        return 'from-gray-500 to-gray-700';
    }
  };

  return (
    <div className="min-h-screen pt-8 bg-gradient-to-br from-gray-50 to-blue-50">
      
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden text-white md:py-24 bg-gradient-to-l from-blue-600 to-indigo-700">
        <div className='grid items-center grid-cols-1 gap-4 md:grid-cols-2'>
          <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6">
            <div className="text-center">
              <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
                مشاريعنا <span className="text-yellow-300">💼</span>
              </h1>
              <p className="max-w-3xl mx-auto mb-8 text-xl md:text-2xl opacity-90">
                استكشف مجموعة مشاريعنا المتميزة التي تعكس إبداعنا وتميزنا في عالم التكنولوجيا
              </p>
              <div className="w-24 h-1 mx-auto bg-yellow-400 rounded-full"></div>
            </div>
          </div>
          <div>
            <Lottie animationData={projectsLottie} loop={true} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-800 md:text-4xl">
              جميع المشاريع <span className="text-blue-600">📂</span>
            </h2>
            <p className="text-lg text-gray-600">
              استعرض جميع مشاريعنا المتنوعة في مختلف المجالات
            </p>
          </div>

          <div className="p-6 mb-8 bg-white border border-gray-100 shadow-sm rounded-2xl">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="relative w-full md:w-64">
                <FaSearch className="absolute text-gray-400 transform -translate-y-1/2 right-3 top-1/2" />
                <input
                  type="text"
                  placeholder="ابحث في المشاريع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full py-2 pl-4 pr-10 text-right border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

           
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setActiveFilter(category.id)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                      activeFilter === category.id
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span>{category.icon}</span>
                    {category.name}
                    <span className="px-2 py-1 text-xs rounded-full bg-white/20">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

        <div className="max-h-screen overflow-y-scroll">
         <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map(project => (
              <div 
                onClick={()=>{router.push(`/MyprojectsPage/${project?.id}`)}}
                key={project.id}
                className="overflow-hidden transition-all duration-300 transform bg-white border border-gray-100 shadow-md cursor-pointer rounded-2xl hover:shadow-xl hover:-translate-y-1 group"
              >
                <div className="relative h-48 overflow-hidden">
                  {project.imageUrl ? (
                    <img 
                      src={getImageUrl(project.imageUrl)} 
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-r ${getCategoryColor(project.projectType)} flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 transition-transform duration-300`}>
                      {project.title}
                    </div>
                  )}
                  
                  {/* بادج التصنيف */}
                  <div className="absolute flex items-center gap-1 px-3 py-1 text-sm font-medium text-gray-700 rounded-full top-3 left-3 bg-white/90 backdrop-blur-sm">
                    {getCategoryIcon(project.projectType)}
                    <span className="text-xs">
                      {project.projectType === 'Graphic design' ? 'تصميم' : 
                       project.projectType === 'Web Development' ? 'ويب' : 
                       project.projectType === 'Mobile App' ? 'موبايل' : project.projectType}
                    </span>
                  </div>

                  {/* بادج الحالة */}
                  <div className="absolute px-2 py-1 text-xs font-bold text-white bg-green-500 rounded-full top-3 right-3">
                    مكتمل
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-800">{project.title}</h3>
                  </div>
                  
                  <p className="mb-4 text-sm text-gray-600 line-clamp-2">{project.description}</p>
                  
                 <div className="flex flex-wrap gap-1 mb-4">
  {project.technologies?.split(' ').map((tech, index) => (
    <span 
      key={index} 
      className="px-2 py-1 text-xs font-medium text-blue-700 rounded-full bg-blue-50"
    >
      {tech}
    </span>
  ))}
</div>

                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="text-xs" />
                      {formatDate(project.completedOn)}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-yellow-500">★</span>
                      {project.projectType}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>  
        </div> 

          {/* رسالة عدم وجود نتائج */}
          {filteredProjects.length === 0 && (
            <div className="py-12 text-center">
              <div className="mb-4 text-6xl">🔍</div>
              <h3 className="mb-2 text-xl font-bold text-gray-700">لا توجد مشاريع مطابقة</h3>
              <p className="text-gray-500">جرب تغيير كلمات البحث أو التصنيفات</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center text-white bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl px-4 mx-auto sm:px-6">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            لديك فكرة مشروع؟ <span className="text-yellow-300">💡</span>
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-xl opacity-90">
            دعنا نعمل معاً لتحويل فكرتك إلى واقع ملموس يلبي تطلعاتك ويتجاوز توقعاتك
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="flex items-center gap-2 px-8 py-3 font-bold text-blue-600 transition-all duration-300 transform bg-white shadow-lg hover:bg-gray-100 rounded-xl hover:scale-105">
              ابدأ مشروعك الآن
              <FaArrowRight />
            </button>
            <button className="flex items-center gap-2 px-8 py-3 font-bold text-white transition-all duration-300 transform bg-transparent border-2 border-white hover:bg-white hover:text-blue-600 rounded-xl hover:scale-105">
              اطلب استشارة مجانية
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;