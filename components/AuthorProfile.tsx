import React from 'react';
import { useI18n } from '../contexts/I18nContext';
import { MapPin, Mail, Github, Twitter, Linkedin, Globe, Award, Layers, GitCommit } from 'lucide-react';

export const AuthorProfile: React.FC = () => {
  const { t } = useI18n();

  const skills = [
    "React", "TypeScript", "Node.js", "Tailwind CSS", "Next.js", "PostgreSQL", "Docker", "AWS"
  ];

  return (
    <div className="max-w-5xl mx-auto w-full animate-fade-in">
      {/* Cover Image */}
      <div className="h-48 md:h-64 w-full rounded-t-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-30 bg-cover bg-center mix-blend-overlay"></div>
      </div>

      <div className="bg-white dark:bg-card-dark rounded-b-2xl shadow-sm border-x border-b border-slate-200 dark:border-slate-800 relative px-6 md:px-10 pb-10">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end -mt-16 mb-8 gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl bg-white dark:bg-card-dark p-1.5 shadow-xl ring-1 ring-black/5 dark:ring-white/10">
              <div 
                className="w-full h-full rounded-xl bg-cover bg-center"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCNm9oHeMdYkQ7_cSgUU7lixtUY5XYB7gpK8pmdHoa3FXm2TPi7J1Kh4sflS1vRf1zzyEbQuV7T9MJ-GmDy3_9e372xPh9BhpwNH6gkgMvEmkvRjiI_6nDpblEyjcIK4dq8yE68oizXkIgqnRsPQ5LR90GVev_UXhscxoC97f9rexyutGM9I7icXgfoAFC4C8eycalPFXKiahYTTUEP83i-5GR8Xg8iS1rWrbFCWErhsQNAb3a9cU6_ZZkmjyV2dgsQ_QYHFhiihe_7")' }}
              ></div>
            </div>
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-card-dark rounded-full"></div>
          </div>
          
          <div className="flex-1 pt-2">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">Alex Dev</h1>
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
             <SocialButton icon={Github} href="https://github.com" label="GitHub" />
             <SocialButton icon={Twitter} href="https://twitter.com" label="Twitter" />
             <SocialButton icon={Linkedin} href="https://linkedin.com" label="LinkedIn" />
             <SocialButton icon={Globe} href="https://example.com" label="Website" />
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Column */}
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

          {/* Sidebar Column */}
          <div className="space-y-6">
            <div className="bg-slate-50 dark:bg-[#1e2936]/50 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
              <div className="grid grid-cols-1 gap-6">
                <StatItem 
                  icon={Award} 
                  label={t('author.stats.experience')} 
                  value="8+" 
                  color="text-amber-500" 
                  bg="bg-amber-500/10"
                />
                <StatItem 
                  icon={Layers} 
                  label={t('author.stats.projects')} 
                  value="42" 
                  color="text-blue-500" 
                  bg="bg-blue-500/10"
                />
                <StatItem 
                  icon={GitCommit} 
                  label={t('author.stats.contributions')} 
                  value="2.5k" 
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
