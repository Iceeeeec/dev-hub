/**
 * 标题: AuthorProfile
 * 说明: 作者个人简介组件
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import React from 'react';
import { useI18n } from '../contexts/I18nContext';
import { MapPin, Mail, Github, Globe, Award, Layers, GitCommit } from 'lucide-react';

export const AuthorProfile: React.FC = () => {
  const { t } = useI18n();

  // 技术栈：Java 相关、部署相关、前端
  const skills = [
    "Java", "Spring Boot", "Spring Cloud", "MyBatis", "MySQL", "Redis",
    "Docker", "K8S", "Linux", "Nginx", "Jenkins", "Git",
    "Vue.js", "React", "TypeScript", "HTML/CSS"
  ];

  return (
    <div className="max-w-5xl mx-auto w-full animate-fade-in">
      {/* 封面图 */}
      <div className="h-48 md:h-64 w-full rounded-t-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://shuwu-java.oss-cn-chengdu.aliyuncs.com/Typroa/Gemini_Generated_Image_514sz8514sz8514s.png')] bg-cover bg-center"></div>
      </div>

      <div className="bg-white dark:bg-card-dark rounded-b-2xl shadow-sm border-x border-b border-slate-200 dark:border-slate-800 relative px-6 md:px-10 pb-10">
        
        {/* 头部信息 */}
        <div className="flex flex-col md:flex-row items-start md:items-end -mt-16 mb-8 gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl bg-white dark:bg-card-dark p-1.5 shadow-xl ring-1 ring-black/5 dark:ring-white/10">
              <div 
                className="w-full h-full rounded-xl bg-cover bg-center"
                style={{ backgroundImage: 'url("https://shuwu-java.oss-cn-chengdu.aliyuncs.com/avatar/1739195886968_头像 (11).png")' }}
              ></div>
            </div>
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-card-dark rounded-full"></div>
          </div>
          
          <div className="flex-1 pt-2">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">述雾</h1>
            <p className="text-lg text-primary font-medium mb-2">{t('author.role')}</p>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                <span>{t('author.location')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4" />
                <span>{t('author.email')}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-4 md:mt-0">
             <SocialButton icon={Github} href="https://github.com/Iceeeeec" label="GitHub Profile" />
             <a 
               href="https://blog.csdn.net/hutao8896" 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-900/10 text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-all border border-orange-200 dark:border-orange-900/30 text-sm font-medium"
             >
               <span className="font-bold">CSDN</span>
             </a>
          </div>
        </div>

        {/* 内容区 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 主区域 */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full"></span>
                {t('author.aboutTitle')}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                {t('author.aboutText')}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                {t('author.skillsTitle')}
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* 侧边栏 */}
          <div className="space-y-6">
            <div className="bg-slate-50 dark:bg-[#1e2936]/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
              <div className="grid grid-cols-1 gap-6">
                <StatItem 
                  icon={Award} 
                  label={t('author.stats.experience')} 
                  value="3" 
                  color="text-amber-500" 
                  bg="bg-amber-500/10"
                />
                <StatItem 
                  icon={Layers} 
                  label={t('author.stats.internships')} 
                  value="2" 
                  color="text-blue-500" 
                  bg="bg-blue-500/10"
                />
                <StatItem 
                  icon={GitCommit} 
                  label={t('author.stats.contributions')} 
                  value="500+" 
                  color="text-emerald-500" 
                  bg="bg-emerald-500/10"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

/**
 * 社交按钮组件
 */
const SocialButton = ({ icon: Icon, href, label }: { icon: any, href: string, label: string }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:shadow-primary/25"
    aria-label={label}
  >
    <Icon className="w-5 h-5" />
  </a>
);

/**
 * 统计项组件
 */
const StatItem = ({ icon: Icon, label, value, color, bg }: { icon: any, label: string, value: string, color: string, bg: string }) => (
  <div className="flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg} ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  </div>
);
