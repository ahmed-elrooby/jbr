import AboutPage from '@/components/About/About'
import React from 'react'
export const metadata = {
  title: 'عن شركتنا - اكتشف قصتنا وخبراتنا',
  description: 'تعرف على شركتنا، فريقنا، رؤيتنا، وخبراتنا في تقديم حلول رقمية مبتكرة.',
  keywords: ['شركة', 'تكنولوجيا', 'خدمات رقمية', 'فريق عمل', 'ابتكار'],
  authors: [{ name: 'اسمك أو الشركة' }],
  robots: 'index, follow',
};
const page = () => {
  return <>
  <AboutPage/>
  </>
}

export default page
