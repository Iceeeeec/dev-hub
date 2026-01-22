import React, { useState, useRef, useEffect } from 'react';
import { MoreVertical, Code, Edit2, Trash2, Share2, Check } from 'lucide-react';
import { Project, ProjectStatus } from '../types';
import { useI18n } from '../contexts/I18nContext';

interface ProjectCardProps {
  project: Project;
  isAuthenticated: boolean;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
  onShare: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  isAuthenticated,
  onEdit,
  onDelete,
  onShare
}) => {
  const { t } = useI18n();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const { 
    name, 
    status, 
    description, 
    icon: Icon, 
    iconColorClass, 
    iconBgClass, 
    iconBorderClass,
    actionLabel,
    actionIcon: ActionIcon,
    repoUrl
  } = project;

  // Handle click outside to close menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <div className="group relative flex flex-col p-5 rounded-xl border border-slate-200 dark:border-card-border bg-white dark:bg-card-dark hover:shadow-xl hover:shadow-primary/5 dark:hover:border-primary/50 transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${iconBgClass} ${iconBorderClass}`}>
            <Icon className={`${iconColorClass} w-6 h-6`} />
          </div>
          <div className="flex flex-col">
            <h3 className="text-slate-900 dark:text-white font-mono font-semibold text-sm tracking-tight">{name}</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              {status === ProjectStatus.ONLINE && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              )}
              {status === ProjectStatus.IDLE && (
                 <span className="w-2 h-2 rounded-full bg-slate-500"></span>
              )}
              {status === ProjectStatus.ERROR && (
                <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]"></span>
              )}
              
              <span className={`text-[11px] font-medium uppercase tracking-wider ${
                status === ProjectStatus.ONLINE ? 'text-emerald-600 dark:text-emerald-400' :
                status === ProjectStatus.ERROR ? 'text-red-500' :
                'text-slate-500'
              }`}>
                {t(`status.${status}`)}
              </span>
            </div>
          </div>
        </div>
        
        {/* Dropdown Menu Trigger */}
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${isMenuOpen ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-white' : ''}`}
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute right-0 top-8 w-40 bg-white dark:bg-[#1e2936] rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden z-20 animate-fade-in origin-top-right">
              <div className="py-1">
                {isAuthenticated && (
                  <>
                    <button 
                      onClick={() => { onEdit(project); setIsMenuOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-blue-500" />
                      {t('actions.edit')}
                    </button>
                    <button 
                      onClick={() => { onDelete(project.id); setIsMenuOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 transition-colors border-b border-slate-100 dark:border-slate-700/50"
                    >
                      <Trash2 className="w-4 h-4" />
                      {t('actions.delete')}
                    </button>
                  </>
                )}
                
                <button 
                  onClick={() => { onShare(project); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
                >
                  <Share2 className="w-4 h-4 text-emerald-500" />
                  {t('actions.share')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed h-10">
        {description}
      </p>

      <div className="mt-auto flex gap-2">
        <button className="flex-1 bg-slate-100 dark:bg-[#233648] hover:bg-primary hover:text-white text-slate-700 dark:text-white text-xs font-medium py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all group-hover:bg-primary group-hover:text-white">
          <ActionIcon className="w-4 h-4" />
          <span>{t(`actions.${actionLabel}`)}</span>
        </button>
        <a 
          href={repoUrl || '#'} 
          target={repoUrl && repoUrl !== '#' ? "_blank" : undefined}
          rel={repoUrl && repoUrl !== '#' ? "noopener noreferrer" : undefined}
          aria-label="View Code" 
          className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-colors ${
            repoUrl 
              ? 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-600 cursor-pointer' 
              : 'border-slate-100 dark:border-slate-800 text-slate-300 dark:text-slate-600 cursor-not-allowed'
          }`}
          onClick={(e) => {
            if (!repoUrl) e.preventDefault();
          }}
        >
          <Code className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};