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
        return `https://jbrdigital.runasp.net${filePath}`;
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
            <div className="flex items-center justify-center min-h-screen pt-20 bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="text-center">
                    <div className="w-32 h-32 mx-auto border-b-2 border-blue-600 rounded-full animate-spin"></div>
                    <p className="mt-4 text-lg text-gray-600">جاري تحميل تفاصيل المشروع...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen pt-20 bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="text-center">
                    <div className="mb-4 text-6xl">❌</div>
                    <h3 className="mb-2 text-2xl font-bold text-gray-800">حدث خطأ</h3>
                    <p className="mb-4 text-gray-600">تعذر تحميل تفاصيل المشروع</p>
                    <button 
                        onClick={() => router.back()}
                        className="flex items-center gap-2 px-6 py-3 mx-auto text-white transition-colors duration-200 bg-blue-600 hover:bg-blue-700 rounded-xl"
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
            <div className="flex items-center justify-center min-h-screen pt-20 bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="text-center">
                    <div className="mb-4 text-6xl">🔍</div>
                    <h3 className="mb-2 text-2xl font-bold text-gray-800">المشروع غير موجود</h3>
                    <button 
                        onClick={() => router.back()}
                        className="flex items-center gap-2 px-6 py-3 mx-auto text-white transition-colors duration-200 bg-blue-600 hover:bg-blue-700 rounded-xl"
                    >
                        <FaArrowLeft />
                        العودة للخلف
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-20 bg-gradient-to-br from-gray-50 to-blue-50">
            {/* زر العودة */}
            <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6">
                <button 
                    onClick={() => router.back()}
                    className="flex items-center gap-2 px-6 py-3 mb-8 text-gray-700 transition-all duration-200 bg-white border border-gray-200 shadow-sm hover:bg-gray-50 rounded-2xl hover:shadow-md"
                >
                    <FaArrowLeft />
                    العودة للمشاريع
                </button>
            </div>

            {/* الهيدر */}
            <section className="relative py-12 bg-white">
                <div className="px-4 mx-auto max-w-7xl sm:px-6">
                    <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
                        {/* الصورة */}
                        <div className="relative">
                            {details.imageUrl ? (
                                <div className="overflow-hidden shadow-2xl rounded-3xl">
                                    <img 
                                        src={getImageUrl(details.imageUrl)} 
                                        alt={details.title}
                                        className="object-cover w-full h-96"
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
                                <span className="px-4 py-2 text-sm font-bold text-blue-700 bg-blue-100 rounded-full">
                                    {details.projectType === 'Graphic design' ? 'تصميم جرافيك' : 
                                     details.projectType === 'Web Development' ? 'تطوير ويب' : 
                                     details.projectType === 'Mobile App' ? 'تطبيق موبايل' : details.projectType}
                                </span>
                            </div>

                            <h1 className="text-4xl font-black leading-tight text-gray-800 md:text-5xl">
                                {details.title}
                            </h1>

                            <p className="text-xl leading-relaxed text-gray-600">
                                {details.description}
                            </p>

                            <div className="grid grid-cols-2 gap-4 py-6">
                                <div className="p-4 text-center bg-gray-50 rounded-2xl">
                                    <FaCalendarAlt className="mx-auto mb-2 text-2xl text-blue-500" />
                                    <p className="text-sm text-gray-600">تاريخ الإنجاز</p>
                                    <p className="font-bold text-gray-800">{formatDate(details.completedOn)}</p>
                                </div>
                                <div className="p-4 text-center bg-gray-50 rounded-2xl">
                                    <FaTag className="mx-auto mb-2 text-2xl text-green-500" />
                                    <p className="text-sm text-gray-600">الحالة</p>
                                    <p className="font-bold text-green-600">مكتمل</p>
                                </div>
                            </div>

                           
                        </div>
                    </div>
                </div>
            </section>

           


            {/* CTA */}
            <section className="py-16 text-center text-white bg-gradient-to-r from-blue-600 to-indigo-700">
                <div className="max-w-4xl px-4 mx-auto sm:px-6">
                    <h2 className="mb-6 text-3xl font-bold md:text-4xl">
                        أعجبك المشروع؟ <span className="text-yellow-300">🚀</span>
                    </h2>
                    <p className="max-w-2xl mx-auto mb-8 text-xl opacity-90">
                        دعنا نناقش مشروعك القادم ونحوله إلى واقع ملموس
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button onClick={()=>{router.push("/ContactPage")}} className="flex items-center gap-2 px-8 py-4 font-bold text-blue-600 transition-all duration-300 transform bg-white shadow-lg hover:bg-gray-100 rounded-2xl hover:scale-105">
                            ابدأ مشروعك الآن
                            <FaArrowLeft />
                        </button>
                        <button onClick={()=>{router.push("/ContactPage")}} className="flex items-center gap-2 px-8 py-4 font-bold text-white transition-all duration-300 transform bg-transparent border-2 border-white hover:bg-white hover:text-blue-600 rounded-2xl hover:scale-105">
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
