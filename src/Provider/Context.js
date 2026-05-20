"use client"
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { createContext, useState } from 'react'
import toast from 'react-hot-toast';
import * as Yup from 'yup'
export const contextdata = createContext()

const Context = ({children}) => {
const baseURL = process.env.NEXT_PUBLIC_API_URL;
console.log(baseURL)
const [loadding,setLoadding] = useState(false)
// contact
const initialvalues={
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
  projectType: ""
}

const validation = Yup.object({
  name: Yup
    .string()
    .trim()
    .required("من فضلك اكتب اسمك — الاسم مهم للتواصل.")
    .min(2, "الاسم قصير جدًا، حاول تكتبه بشكل أوضح."),
  
  company: Yup
    .string()
    .trim()
    .required("اسم الشركة مهم — من فضلك اكتب اسم الشركة.")
    .min(2, "اسم الشركة قصير جدًا."),

  email: Yup
    .string()
    .trim()
    .required("الإيميل مطلوب علشان نقدر نرجع لك.")
    .email("صيغة البريد الإلكتروني غير صحيحة — مثال: you@example.com"),

  phone: Yup
    .string()
    .trim()
    .required("رقم الهاتف مطلوب لسهولة التواصل."),  
  message: Yup
    .string()
    .trim()
    .required("اكتب رسالتك أو تفاصيل المشروع.")
    .min(10, "الرسالة قصيرة جدًا — حاول تشرح الطلب بشكل أوضح."),
  
  projectType: Yup
    .string()
    .required("من فضلك اختر نوع المشروع."),
});

const sendMessage = async(values)=>{
  try {
    setLoadding(true)
    const {data} = await axios.post(`${baseURL}/contact`,values,{
      headers:{
        'Content-Type':'application/json'
      }
    })
    console.log(data)
    return data
  }catch(err){
    throw err
}finally{
  setLoadding(false)
}
}
const handlesendMessageMutation = useMutation({
  mutationKey:["message"],
  mutationFn:sendMessage,
  onSuccess:(data)=>{
    toast.success(data.message)
  },onError(err){
    toast.error(err.response.data.message)
  }

})
const handleSubmit = (values)=>{
  handlesendMessageMutation.mutate(values)
}
// get team  
const getTeam = async()=>{
  try {
    const {data} = await axios.get(`${baseURL}/team`)
    console.log(data)
    return data
  }catch(err){
    throw err
  }
}
const {data:team}=useQuery({
  queryKey:["team"],
  queryFn:getTeam,
 
})
// get clients 
const getClients = async()=>{
  try {
    const {data} = await axios.get(`${baseURL}/Clients`)
    console.log(data)
    return data
  }catch(err){
    throw err
  }
}
const {data:clients}=useQuery({
  queryKey:["clients"],
  queryFn:getClients,

})
// get projects
const getProjects = async()=>{
  try {
    const {data} = await axios.get(`${baseURL}/Projects`)
    console.log(data)
    return data
  }catch(err){
    throw err
  }
}

const {data:projects}=useQuery({
  queryKey:["projects"],
  queryFn:getProjects,
})

// get one project 
const getOneProject = async(id)=>{
  try {
    const {data} = await axios.get(`${baseURL}/Projects/${id}`)
    console.log(data)
    return data
  }catch(err){
    throw err
  }
}
// get testimonials 
const getTestimonials = async()=>{
  try {
    const {data} = await axios.get(`${baseURL}/Testimonials`)
    console.log(data)
    return data
  }catch(err){
    throw err
  }
}
const {data:testimonials}=useQuery({
  queryKey:["testimonials"],
  queryFn:getTestimonials,
})
return <contextdata.Provider value={{
  handleSubmit,projects,clients,testimonials,initialvalues,loadding,getOneProject,validation,team}}>
    {children}
  </contextdata.Provider>
}

export default Context
