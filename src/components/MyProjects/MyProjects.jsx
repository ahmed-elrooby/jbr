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

    return `http://192.168.1.25:5070${filePath}`;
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-8">
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-l from-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 items-center'>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                مشاريعنا <span className="text-yellow-300">💼</span>
              </h1>
              <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
                استكشف مجموعة مشاريعنا المتميزة التي تعكس إبداعنا وتميزنا في عالم التكنولوجيا
              </p>
              <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
            </div>
          </div>
          <div>
            <Lottie animationData={projectsLottie} loop={true} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              جميع المشاريع <span className="text-blue-600">📂</span>
            </h2>
            <p className="text-gray-600 text-lg">
              استعرض جميع مشاريعنا المتنوعة في مختلف المجالات
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="relative w-full md:w-64">
                <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث في المشاريع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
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
                    <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

        <div className="max-h-screen overflow-y-scroll">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredProjects.map(project => (
              <div 
                onClick={()=>{router.push(`/MyprojectsPage/${project?.id}`)}}
                key={project.id}
                className="bg-white cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 group"
              >
                <div className="relative h-48 overflow-hidden">
                  {project.imageUrl ? (
                    <img 
                      src={getImageUrl(project.imageUrl)} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-r ${getCategoryColor(project.projectType)} flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 transition-transform duration-300`}>
                      {project.title}
                    </div>
                  )}
                  
                  {/* بادج التصنيف */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700 flex items-center gap-1">
                    {getCategoryIcon(project.projectType)}
                    <span className="text-xs">
                      {project.projectType === 'Graphic design' ? 'تصميم' : 
                       project.projectType === 'Web Development' ? 'ويب' : 
                       project.projectType === 'Mobile App' ? 'موبايل' : project.projectType}
                    </span>
                  </div>

                  {/* بادج الحالة */}
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    مكتمل
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-gray-800">{project.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                  
                 <div className="flex flex-wrap gap-1 mb-4">
  {project.technologies?.split(' ').map((tech, index) => (
    <span 
      key={index} 
      className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium"
    >
      {tech}
    </span>
  ))}
</div>

                  
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="text-xs" />
                      {formatDate(project.completedOn)}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500 text-xs">★</span>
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
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">لا توجد مشاريع مطابقة</h3>
              <p className="text-gray-500">جرب تغيير كلمات البحث أو التصنيفات</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            لديك فكرة مشروع؟ <span className="text-yellow-300">💡</span>
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            دعنا نعمل معاً لتحويل فكرتك إلى واقع ملموس يلبي تطلعاتك ويتجاوز توقعاتك
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2">
              ابدأ مشروعك الآن
              <FaArrowRight />
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              اطلب استشارة مجانية
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;