import Contact from '@/components/Contact/Contact';
import React from 'react';

export const metadata = {
  title: 'تواصل معنا - خدماتنا الرقمية',
  description: 'هل لديك استفسار أو مشروع؟ تواصل معنا الآن وسنكون سعداء بخدمتك.',
  keywords: ['تواصل', 'اتصال', 'خدمات رقمية', 'استفسار', 'مشروع'],
  authors: [{ name: "jbr digital" }],
  robots: 'index, follow',
};

const Page = () => {
  return <Contact />;
};

export default Page;
