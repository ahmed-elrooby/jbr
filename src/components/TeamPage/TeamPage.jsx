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

  return `http://192.168.1.25:5070${filePath}`;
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 pt-20 overflow-hidden">
      
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <div className='grid grid-cols-1 md:grid-cols-2 items-center justify-between'>
              <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  فريقنا <span className="text-yellow-400">🌟</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
                  نخبة من العباقرة والمبدعين الذين يجمعون بين الخبرة العميقة والإبداع اللامحدود 
                  لصنع المستحيل وتحقيق ما يتجاوز الخيال
                </p>
                <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mb-12"></div>
              </div>
              <Lottie animationData={teamLottie} loop={true}/>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, idx) => (
                <div 
                  key={idx}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-cyan-400/50 transition-all duration-500 transform hover:-translate-y-2"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-cyan-200 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              كل النجوم <span className="text-purple-400">✨</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              تعرف على كل أعضاء فريقنا المتميزين الذين يصنعون الفرق في كل مشروع
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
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
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                  {dept.count}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMembers.map((member, index) => {
              const socialLinks = getSocialLinks(member);
              
              return (
                <div 
                  key={member.id}
                  className="group relative"
                  onMouseEnter={() => setHoveredMember(member.id)}
                  onMouseLeave={() => setHoveredMember(null)}
                >
                  <div className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 border-2 transition-all duration-500 h-full ${
                    hoveredMember === member.id 
                      ? 'border-cyan-400 scale-105 shadow-2xl shadow-cyan-500/20' 
                      : 'border-white/10 hover:border-purple-400/50'
                  }`}>
                    
                    {member.isManager && (
                      <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-gray-900 px-3 py-1 rounded-full text-sm font-bold z-10">
                        👑 مدير
                      </div>
                    )}

                    <div className="relative mb-4">
                      {member.file ? (
                        <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl p-1 mx-auto">
                          <img 
                            src={getImageUrl(member?.file)} 
                            alt={member.fullName}
                            className="w-full h-full rounded-xl object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl p-1 mx-auto">
                          <div className="w-full h-full bg-gray-800 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                            {member.fullName?.split(' ').map(n => n[0]).join('')}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-center">
                      <h3 className="text-lg font-black text-white mb-1">{member.fullName}</h3>
                      <p className="text-cyan-400 font-bold text-sm mb-3">{member.roleTitle}</p>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{member.bio}</p>

                      <div className={`flex gap-2 justify-center transition-all duration-300 ${
                        hoveredMember === member.id ? 'opacity-100' : 'opacity-0 h-0'
                      }`}>
                        {Object.entries(socialLinks).map(([platform, link]) => (
                          <a 
                            key={platform}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-cyan-500 transition-colors duration-200 text-sm"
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

      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl p-12 border border-cyan-500/20 backdrop-blur-lg">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              انضم إلى فريق النجوم <span className="text-yellow-400">🚀</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              هل تمتلك الموهبة والشغف لصنع الفرق؟ انضم إلى فريقنا من المبدعين واصنع مستقبلاً يتجاوز الخيال
            </p>
            <div className="mt-4 justify-center flex">
              
              <button onClick={()=>{router.push("/ContactPage")}} className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 border border-white/20 backdrop-blur-lg flex items-center gap-3">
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