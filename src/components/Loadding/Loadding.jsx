"use client"
import Lottie from 'lottie-react'
import React from 'react'
import loaddinganimation from "../../images/Loading.json"

const Loadding = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      
      {/* Animation Container */}
      <div className="w-full max-w-sm md:max-w-md">
        <Lottie 
          animationData={loaddinganimation} 
          loop={true} 
          autoplay={true}
          className="w-full h-auto"
        />
      </div>

      {/* Simple Loading Text */}
      <div className="text-center mt-6">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
          جاري التحميل
        </h2>
      </div>

    </div>
  )
}

export default Loadding