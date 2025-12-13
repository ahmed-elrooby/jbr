"use client"
import { contextdata } from '@/Provider/Context'
import { useQuery } from '@tanstack/react-query'
import React, { useContext } from 'react'
import { FaCalendarAlt, FaTag, FaArrowLeft, FaExternalLinkAlt, FaGithub, FaStar, FaPalette, FaCode, FaMobile, FaDesktop, FaClock, FaUserTie } from 'react-icons/fa'
import { useRouter } from 'next/navigation'

const ProjectDetails = ({id}) => {
    const { getOneProject } = useContext(contextdata)
    const router = useRouter()
    
    const { data: details, isLoading, error } = useQuery({
        queryKey: ['projectDetails', id],
        queryFn: () => getOneProject(id)
    })

    const getImageUrl = (filePath) => {
        if (!filePath) return null;
        if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
            return filePath;
        }
        return `http://192.168.1.25:5070${filePath}`;
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-EG', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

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

    const getCategoryColor = (projectType) => {
        switch (projectType) {
            case 'Graphic design':
                return 'bg-gradient-to-r from-purple-500 to-pink-500';
            case 'Web Development':
                return 'bg-gradient-to-r from-blue-500 to-cyan-500';
            case 'Mobile App':
                return 'bg-gradient-to-r from-green-500 to-emerald-500';
            default:
                return 'bg-gradient-to-r from-gray-500 to-gray-700';
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-gray-600 mt-4 text-lg">جاري تحميل تفاصيل المشروع...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">❌</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">حدث خطأ</h3>
                    <p className="text-gray-600 mb-4">تعذر تحميل تفاصيل المشروع</p>
                    <button 
                        onClick={() => router.back()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors duration-200 flex items-center gap-2 mx-auto"
                    >
                        <FaArrowLeft />
                        العودة للخلف
                    </button>
                </div>
            </div>
        );
    }

    if (!details) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">المشروع غير موجود</h3>
                    <button 
                        onClick={() => router.back()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors duration-200 flex items-center gap-2 mx-auto"
                    >
                        <FaArrowLeft />
                        العودة للخلف
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20">
            {/* زر العودة */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                <button 
                    onClick={() => router.back()}
                    className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-2xl transition-all duration-200 shadow-sm border border-gray-200 hover:shadow-md flex items-center gap-2 mb-8"
                >
                    <FaArrowLeft />
                    العودة للمشاريع
                </button>
            </div>

            {/* الهيدر */}
            <section className="relative py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* الصورة */}
                        <div className="relative">
                            {details.imageUrl ? (
                                <div className="rounded-3xl overflow-hidden shadow-2xl">
                                    <img 
                                        src={getImageUrl(details.imageUrl)} 
                                        alt={details.title}
                                        className="w-full h-96 object-cover"
                                    />
                                </div>
                            ) : (
                                <div className={`w-full h-96 rounded-3xl flex items-center justify-center text-white text-4xl font-bold ${getCategoryColor(details.projectType)}`}>
                                    {details.title}
                                </div>
                            )}
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-2xl text-white ${getCategoryColor(details.projectType)}`}>
                                    {getCategoryIcon(details.projectType)}
                                </div>
                                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold">
                                    {details.projectType === 'Graphic design' ? 'تصميم جرافيك' : 
                                     details.projectType === 'Web Development' ? 'تطوير ويب' : 
                                     details.projectType === 'Mobile App' ? 'تطبيق موبايل' : details.projectType}
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-black text-gray-800 leading-tight">
                                {details.title}
                            </h1>

                            <p className="text-xl text-gray-600 leading-relaxed">
                                {details.description}
                            </p>

                            <div className="grid grid-cols-2 gap-4 py-6">
                                <div className="bg-gray-50 rounded-2xl p-4 text-center">
                                    <FaCalendarAlt className="text-blue-500 text-2xl mx-auto mb-2" />
                                    <p className="text-sm text-gray-600">تاريخ الإنجاز</p>
                                    <p className="font-bold text-gray-800">{formatDate(details.completedOn)}</p>
                                </div>
                                <div className="bg-gray-50 rounded-2xl p-4 text-center">
                                    <FaTag className="text-green-500 text-2xl mx-auto mb-2" />
                                    <p className="text-sm text-gray-600">الحالة</p>
                                    <p className="font-bold text-green-600">مكتمل</p>
                                </div>
                            </div>

                           
                        </div>
                    </div>
                </div>
            </section>

           


            {/* CTA */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        أعجبك المشروع؟ <span className="text-yellow-300">🚀</span>
                    </h2>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                        دعنا نناقش مشروعك القادم ونحوله إلى واقع ملموس
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <button onClick={()=>{router.push("/ContactPage")}} className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2">
                            ابدأ مشروعك الآن
                            <FaArrowLeft />
                        </button>
                        <button onClick={()=>{router.push("/ContactPage")}} className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                            <FaUserTie />
                            تواصل معنا
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ProjectDetails
