import ProjectsPage from '@/components/MyProjects/MyProjects';
import React from 'react';

export const metadata = {
  title: 'مشاريعي - معرض الأعمال الرقمية',
  description: 'اكتشف مشاريعي الرقمية المتنوعة والمتميزة في تطوير المواقع والتصميم والتطبيقات.',
  keywords: ['مشاريع', 'أعمال رقمية', 'تطوير مواقع', 'تصميم', 'تطبيقات'],
  authors: [{ name: "jbr digital" }],
  robots: 'index, follow',
};

const Page = () => {
  return <ProjectsPage />;
};

export default Page;
