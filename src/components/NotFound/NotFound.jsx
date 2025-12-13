"use client"
import React from 'react'
import Lottie from 'lottie-react';
import errorPage from "../../images/Error 404 Page.json"
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const NotFound = () => {
    const router = useRouter()
  return (
    <div className="min-h-screen bg-gradient-to-br pt-16 from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-12">
        
        <div className="w-full lg:w-1/2 max-w-lg">
          <Lottie 
            animationData={errorPage} 
            loop={true}
            className="w-full h-auto"
          />
        </div>

        <div className="w-full lg:w-1/2 text-center lg:text-right">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            الصفحة غير موجودة
          </h1>
          
          <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
            عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها. 
            قد تكون الصفحة قد تم نقلها أو حذفها.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link 
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
            >
              العودة للصفحة الرئيسية
            </Link>
            
            <button 
              onClick={() => router.back()}
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
            >
              العودة للخلف
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-12 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              قد تساعدك هذه الخيارات:
            </h3>
            <ul className="text-gray-600 space-y-2 text-right">
              <li>• التحقق من عنوان URL</li>
              <li>• استخدام شريط البحث</li>
              <li>• تصفح الأقسام الرئيسية</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;