"use client"
import Lottie from 'lottie-react';
import React, { useState, useEffect, useContext } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaStar, FaRocket, FaMagic, FaLightbulb, FaHeart, FaAward, FaCode, FaPalette, FaMobile, FaServer, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';
import teamLottie from "../../images/team.json"
import { contextdata } from '@/Provider/Context';
import { useRouter } from 'next/navigation';

const TeamPage = () => {
  const { team } = useContext(contextdata);
  const [activeDepartment, setActiveDepartment] = useState('all');
  const [hoveredMember, setHoveredMember] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
const router = useRouter()
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // بيانات الفريق من context
  const teamData = team || [];

  // الأقسام
  const departments = [
    { id: 'all', name: 'الفريق بأكمله', icon: '👥', count: teamData.length },
    { id: 'leadership', name: 'القيادة', icon: '👑', count: teamData.filter(m => m.isManager).length },
    { id: 'development', name: 'التطوير', icon: '💻', count: teamData.filter(m => m.roleTitle?.includes('Developer')).length },
    { id: 'flutter', name: 'تطبيقات', icon: '📱', count: teamData.filter(m => m.roleTitle?.includes('Mobile application developer')).length },
    { id: 'design', name: 'التصميم', icon: '🎨', count: teamData.filter(m => m.roleTitle?.includes('جرافيك ديزاين')).length }
  ];

  // تصفية الأعضاء
  const filteredMembers = teamData.filter(member => {
    if (activeDepartment === 'all') return true;
    if (activeDepartment === 'leadership') return member.isManager;
    if (activeDepartment === 'development') return member.roleTitle?.includes('Developer');
    if (activeDepartment === 'flutter') return member.roleTitle?.includes('Mobile application developer');
    if (activeDepartment === 'design') return member.roleTitle?.includes('جرافيك ديزاين');
    return true;
  });
const getImageUrl = (filePath) => {
  if (!filePath) return null;

  if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
    return filePath;
  }

  return `https://jbrdigital.runasp.net${filePath}`;
};
  const stats = [
    { number: '50+', label: 'مشروع سنوياً', icon: '🚀' },
    { number: '5+', label: 'خبرة متوسطة', icon: '🏆' },
    { number: '99%', label: 'رضا العملاء', icon: '⭐' },
    { number: '24/7', label: 'دعم مستمر', icon: '🛡️' }
  ];

  const getSocialLinks = (member) => {
    const social = {};
    if (member.linkedIn) social.linkedin = member.linkedIn;
    if (member.email) social.email = `mailto:${member.email}`;
    return social;
  };

  return (
    <div className="min-h-screen pt-20 overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      
      <section className="relative py-20 overflow-hidden md:py-32">
        <div className="absolute inset-0">
          <div className="absolute bg-purple-500 rounded-full top-1/4 left-1/4 w-96 h-96 mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bg-blue-500 rounded-full top-1/3 right-1/4 w-96 h-96 mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
          <div className="absolute rounded-full bottom-1/4 left-1/3 w-96 h-96 bg-cyan-500 mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6">
          <div className="text-center">
            <div className='grid items-center justify-between grid-cols-1 md:grid-cols-2'>
              <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <h1 className="mb-6 text-5xl font-black text-transparent text-white md:text-7xl lg:text-8xl bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text">
                  فريقنا <span className="text-yellow-400">🌟</span>
                </h1>
                <p className="max-w-4xl mx-auto mb-8 text-xl leading-relaxed text-gray-300 md:text-2xl">
                  نخبة من العباقرة والمبدعين الذين يجمعون بين الخبرة العميقة والإبداع اللامحدود 
                  لصنع المستحيل وتحقيق ما يتجاوز الخيال
                </p>
                <div className="w-32 h-1 mx-auto mb-12 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"></div>
              </div>
              <Lottie animationData={teamLottie} loop={true}/>
            </div>

            <div className="grid max-w-4xl grid-cols-2 gap-6 mx-auto md:grid-cols-4">
              {stats.map((stat, idx) => (
                <div 
                  key={idx}
                  className="p-6 transition-all duration-500 transform border bg-white/10 backdrop-blur-lg rounded-2xl border-white/20 hover:border-cyan-400/50 hover:-translate-y-2"
                >
                  <div className="mb-2 text-3xl">{stat.icon}</div>
                  <div className="mb-1 text-3xl font-bold text-white">{stat.number}</div>
                  <div className="font-medium text-cyan-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="px-4 mx-auto max-w-7xl sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-6 text-4xl font-black text-white md:text-5xl">
              كل النجوم <span className="text-purple-400">✨</span>
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-gray-300">
              تعرف على كل أعضاء فريقنا المتميزين الذين يصنعون الفرق في كل مشروع
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {departments.map(dept => (
              <button
                key={dept.id}
                onClick={() => setActiveDepartment(dept.id)}
                className={`px-6 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center gap-3 border-2 ${
                  activeDepartment === dept.id
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-transparent shadow-lg shadow-cyan-500/25'
                    : 'bg-white/10 text-gray-300 border-white/10 hover:border-cyan-400/50 hover:text-white'
                }`}
              >
                <span className="text-xl">{dept.icon}</span>
                {dept.name}
                <span className="px-2 py-1 text-xs rounded-full bg-white/20">
                  {dept.count}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMembers.map((member, index) => {
              const socialLinks = getSocialLinks(member);
              
              return (
                <div 
                  key={member.id}
                  className="relative group"
                  onMouseEnter={() => setHoveredMember(member.id)}
                  onMouseLeave={() => setHoveredMember(null)}
                >
                  <div className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 border-2 transition-all duration-500 h-full ${
                    hoveredMember === member.id 
                      ? 'border-cyan-400 scale-105 shadow-2xl shadow-cyan-500/20' 
                      : 'border-white/10 hover:border-purple-400/50'
                  }`}>
                    
                    {member.isManager && (
                      <div className="absolute z-10 px-3 py-1 text-sm font-bold text-gray-900 rounded-full -top-3 -right-3 bg-gradient-to-r from-yellow-500 to-orange-500">
                        👑 مدير
                      </div>
                    )}

                    <div className="relative mb-4">
                      {member.file ? (
                        <div className="w-20 h-20 p-1 mx-auto bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl">
                          <img 
                            src={getImageUrl(member?.file)} 
                            alt={member.fullName}
                            className="object-cover w-full h-full rounded-xl"
                          />
                        </div>
                      ) : (
                        <div className="w-20 h-20 p-1 mx-auto bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl">
                          <div className="flex items-center justify-center w-full h-full text-xl font-bold text-white bg-gray-800 rounded-xl">
                            {member.fullName?.split(' ').map(n => n[0]).join('')}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-center">
                      <h3 className="mb-1 text-lg font-black text-white">{member.fullName}</h3>
                      <p className="mb-3 text-sm font-bold text-cyan-400">{member.roleTitle}</p>
                      <p className="mb-4 text-sm text-gray-400 line-clamp-2">{member.bio}</p>

                      <div className={`flex gap-2 justify-center transition-all duration-300 ${
                        hoveredMember === member.id ? 'opacity-100' : 'opacity-0 h-0'
                      }`}>
                        {Object.entries(socialLinks).map(([platform, link]) => (
                          <a 
                            key={platform}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center w-8 h-8 text-sm text-white transition-colors duration-200 rounded-lg bg-white/10 hover:bg-cyan-500"
                          >
                            {platform === 'linkedin' && <FaLinkedin />}
                            {platform === 'email' && <FaEnvelope />}
                            {platform === 'github' && <FaGithub />}
                            {platform === 'twitter' && <FaTwitter />}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="max-w-4xl px-4 mx-auto text-center sm:px-6">
          <div className="p-12 border bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl border-cyan-500/20 backdrop-blur-lg">
            <h2 className="mb-6 text-4xl font-black text-white md:text-5xl">
              انضم إلى فريق النجوم <span className="text-yellow-400">🚀</span>
            </h2>
            <p className="max-w-2xl mx-auto mb-8 text-xl text-gray-300">
              هل تمتلك الموهبة والشغف لصنع الفرق؟ انضم إلى فريقنا من المبدعين واصنع مستقبلاً يتجاوز الخيال
            </p>
            <div className="flex justify-center mt-4">
              
              <button onClick={()=>{router.push("/ContactPage")}} className="flex items-center gap-3 px-8 py-4 font-bold text-white transition-all duration-300 transform border bg-white/10 hover:bg-white/20 rounded-2xl hover:scale-105 border-white/20 backdrop-blur-lg">
                <FaEnvelope /> تواصل معنا
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamPage;