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
  LucideIcon 
} from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';
import { Project, ProjectStatus } from '../types';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, description: string, status: ProjectStatus, icon: LucideIcon, repoUrl: string) => void;
  projectToEdit?: Project | null;
}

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
];

export const AddProjectModal: React.FC<AddProjectModalProps> = ({ isOpen, onClose, onSubmit, projectToEdit }) => {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [status, setStatus] = useState<ProjectStatus>(ProjectStatus.ONLINE);
  const [selectedIconName, setSelectedIconName] = useState('Globe');

  // Load project data when editing
  useEffect(() => {
    if (isOpen && projectToEdit) {
      setName(projectToEdit.name);
      setDescription(projectToEdit.description);
      setRepoUrl(projectToEdit.repoUrl || '');
      setStatus(projectToEdit.status);
      
      // Try to match the icon
      const matchedIcon = AVAILABLE_ICONS.find(i => i.component === projectToEdit.icon);
      if (matchedIcon) {
        setSelectedIconName(matchedIcon.name);
      }
    } else if (isOpen && !projectToEdit) {
      // Reset defaults for new project
      setName('');
      setDescription('');
      setRepoUrl('');
      setStatus(ProjectStatus.ONLINE);
      setSelectedIconName('Globe');
    }
  }, [isOpen, projectToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && description) {
      const iconObj = AVAILABLE_ICONS.find(i => i.name === selectedIconName) || AVAILABLE_ICONS[0];
      onSubmit(name, description, status, iconObj.component, repoUrl);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#16202a] w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all scale-100 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800/50">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            {projectToEdit ? t('addProject.editTitle') : t('addProject.title')}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('addProject.name')}</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('addProject.namePlaceholder')}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('addProject.description')}</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('addProject.descPlaceholder')}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400 min-h-[80px] resize-none"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('addProject.repoUrl')}</label>
            <input 
              type="url" 
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder={t('addProject.repoUrlPlaceholder')}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400"
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('addProject.status')}</label>
             <div className="flex gap-2">
                {(Object.values(ProjectStatus) as ProjectStatus[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border transition-all ${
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

          <div>
             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t('addProject.icon')}</label>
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
                    className={`flex items-center justify-center p-2.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                        : 'bg-slate-50 dark:bg-[#111a22] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1e2936]'
                    }`}
                   >
                     <IconComponent className="w-5 h-5" />
                   </button>
                 );
               })}
             </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-[#1e2936] transition-colors"
            >
              {t('addProject.cancel')}
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/25"
            >
              {projectToEdit ? t('addProject.save') : t('addProject.add')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};