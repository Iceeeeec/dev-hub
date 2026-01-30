/**
 * 标题: AddProjectModal
 * 说明: 添加/编辑项目的模态框组件
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Globe, 
  ShoppingCart, 
  Server, 
  Database, 
  Code, 
  Layout, 
  Smartphone, 
  Terminal, 
  Cloud, 
  Cpu, 
  LucideIcon,
  Gamepad2,
  Monitor,
  Music,
  Film,
  Camera,
  Palette,
  BookOpen,
  MessageSquare,
  Rss,
  Zap
} from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';
import { Project, ProjectStatus } from '../types';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, description: string, summary: string, status: ProjectStatus, icon: LucideIcon, repoUrl: string, siteUrl: string) => void;
  projectToEdit?: Project | null;
}

// 可用图标列表，包含游戏、多媒体等类型
const AVAILABLE_ICONS = [
  { name: 'Globe', component: Globe },
  { name: 'Store', component: ShoppingCart },
  { name: 'Server', component: Server },
  { name: 'Data', component: Database },
  { name: 'Code', component: Code },
  { name: 'Layout', component: Layout },
  { name: 'Mobile', component: Smartphone },
  { name: 'Term', component: Terminal },
  { name: 'Cloud', component: Cloud },
  { name: 'Cpu', component: Cpu },
  { name: 'Game', component: Gamepad2 },
  { name: 'Monitor', component: Monitor },
  { name: 'Music', component: Music },
  { name: 'Film', component: Film },
  { name: 'Camera', component: Camera },
  { name: 'Art', component: Palette },
  { name: 'Book', component: BookOpen },
  { name: 'Chat', component: MessageSquare },
  { name: 'Blog', component: Rss },
  { name: 'Flash', component: Zap }
];

export const AddProjectModal: React.FC<AddProjectModalProps> = ({ isOpen, onClose, onSubmit, projectToEdit }) => {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [summary, setSummary] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [status, setStatus] = useState<ProjectStatus>(ProjectStatus.ONLINE);
  const [selectedIconName, setSelectedIconName] = useState('Globe');

  // 加载编辑时的项目数据
  useEffect(() => {
    if (isOpen && projectToEdit) {
      setName(projectToEdit.name);
      setDescription(projectToEdit.description);
      setSummary(projectToEdit.summary || '');
      setRepoUrl(projectToEdit.repoUrl || '');
      setSiteUrl(projectToEdit.siteUrl || '');
      setStatus(projectToEdit.status);
      
      const matchedIcon = AVAILABLE_ICONS.find(i => i.component === projectToEdit.icon);
      if (matchedIcon) {
        setSelectedIconName(matchedIcon.name);
      }
    } else if (isOpen && !projectToEdit) {
      setName('');
      setDescription('');
      setSummary('');
      setRepoUrl('');
      setSiteUrl('');
      setStatus(ProjectStatus.ONLINE);
      setSelectedIconName('Globe');
    }
  }, [isOpen, projectToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && description) {
      const iconObj = AVAILABLE_ICONS.find(i => i.name === selectedIconName) || AVAILABLE_ICONS[0];
      onSubmit(name, description, summary, status, iconObj.component, repoUrl, siteUrl);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#16202a] w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all scale-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800/50 flex-shrink-0">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {projectToEdit ? t('addProject.editTitle') : t('addProject.title')}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Column: Basic Info */}
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{t('addProject.name')}</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('addProject.namePlaceholder')}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400 text-sm"
                  required
                />
              </div>

              {/* Site URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{t('addProject.siteUrl')}</label>
                <input 
                  type="text" 
                  value={siteUrl}
                  onChange={(e) => setSiteUrl(e.target.value)}
                  placeholder={t('addProject.siteUrlPlaceholder')}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400 text-sm"
                />
              </div>
              
              {/* Repo URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{t('addProject.repoUrl')}</label>
                <input 
                  type="text" 
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder={t('addProject.repoUrlPlaceholder')}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400 text-sm"
                />
              </div>

              {/* Status */}
              <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{t('addProject.status')}</label>
                 <div className="flex gap-2">
                    {(Object.values(ProjectStatus) as ProjectStatus[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatus(s)}
                        className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
                          status === s 
                            ? 'bg-primary/10 border-primary text-primary' 
                            : 'bg-transparent border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e2936]'
                        }`}
                      >
                        {t(`status.${s}`)}
                      </button>
                    ))}
                 </div>
              </div>
            </div>

            {/* Right Column: Summary, Description & Icon */}
            <div className="space-y-4 flex flex-col h-full">
              {/* Summary */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{t('addProject.summary')}</label>
                <input 
                  type="text"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder={t('addProject.summaryPlaceholder')}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400 text-sm"
                />
              </div>
              
              {/* Description */}
              <div className="flex-1 flex flex-col">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{t('addProject.description')}</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t('addProject.descPlaceholder')}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400 text-sm resize-none flex-1 min-h-[80px]"
                  required
                />
              </div>

              {/* Icon Selection */}
              <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{t('addProject.icon')}</label>
                 <div className="grid grid-cols-5 gap-2">
                   {AVAILABLE_ICONS.map((iconObj) => {
                     const IconComponent = iconObj.component;
                     const isSelected = selectedIconName === iconObj.name;
                     return (
                       <button
                        key={iconObj.name}
                        type="button"
                        onClick={() => setSelectedIconName(iconObj.name)}
                        title={iconObj.name}
                        className={`flex items-center justify-center p-2 rounded-lg border transition-all ${
                          isSelected
                            ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                            : 'bg-slate-50 dark:bg-[#111a22] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1e2936]'
                        }`}
                       >
                         <IconComponent className="w-4 h-4" />
                       </button>
                     );
                   })}
                 </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-6 mt-2 flex gap-3 border-t border-slate-100 dark:border-slate-800/50">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-[#1e2936] transition-colors"
            >
              {t('addProject.cancel')}
            </button>
            <button 
              type="submit"
              className="ml-auto px-6 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/25"
            >
              {projectToEdit ? t('addProject.save') : t('addProject.add')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};