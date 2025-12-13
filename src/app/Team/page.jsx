import TeamPage from '@/components/TeamPage/TeamPage';
import React from 'react';

export const metadata = {
  title: 'فريقنا - نجوم الإبداع والابتكار',
  description: 'تعرف على فريقنا المتميز من القادة والمطورين والمصممين الذين يصنعون الفرق في كل مشروع.',
  keywords: ['فريق', 'قادة', 'مصممين', 'مطورين', 'ابتكار', 'مشاريع'],
  authors: [{ name: "jbr digital" }],
  robots: 'index, follow',
};

const Page = () => {
  return <TeamPage />;
};

export default Page;
