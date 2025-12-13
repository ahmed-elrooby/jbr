import ClientsPage from '@/components/Clients/Clients';
import React from 'react';

export const metadata = {
  title: 'عملاؤنا - شركاؤنا في النجاح',
  description: 'تعرف على أبرز عملائنا وشركائنا الذين يثقون في خدماتنا الرقمية والمبتكرة.',
  keywords: ['عملاء', 'شركاء', 'خدمات رقمية', 'نجاح', 'ابتكار'],
  robots: 'index, follow',
};

const Page = () => {
  return <ClientsPage />;
};

export default Page;
