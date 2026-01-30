/**
 * 标题: ShareModal
 * 说明: 分享信息对话框
 * 时间: 2026-01-23
 * @author: zhoujunyu
 */

import React, { useState } from 'react';
import { X, Copy, Check, Globe, Github } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';
import { Project } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, project }) => {
  const { t } = useI18n();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!isOpen || !project) return null;

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getCopyButton = (text: string, field: string) => (
    <button
      onClick={() => handleCopy(text, field)}
      className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1e2936] text-slate-400 hover:text-primary transition-colors"
      title="Copy"
    >
      {copiedField === field ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#16202a] w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all scale-100">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800/50">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('share.title')}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${project.iconBgClass} ${project.iconColorClass}`}>
              {React.createElement(project.icon, { className: 'w-6 h-6' })}
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">{project.name}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 truncate max-w-[200px]">{project.description}</p>
            </div>
          </div>

          {project.siteUrl && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-3 h-3" /> {t('share.website')}
              </label>
              <div className="flex items-center gap-2 p-2.5 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-xl group/input">
                <span className="text-sm text-slate-600 dark:text-slate-300 truncate flex-1 font-mono">{project.siteUrl}</span>
                {getCopyButton(project.siteUrl, 'siteUrl')}
              </div>
            </div>
          )}

          {project.repoUrl && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Github className="w-3 h-3" /> {t('share.repo')}
              </label>
              <div className="flex items-center gap-2 p-2.5 bg-slate-50 dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-xl group/input">
                <span className="text-sm text-slate-600 dark:text-slate-300 truncate flex-1 font-mono">{project.repoUrl}</span>
                {getCopyButton(project.repoUrl, 'repoUrl')}
              </div>
            </div>
          )}
          
          <div className="pt-2 text-center text-xs text-slate-400">
             {t('share.desc')}
          </div>
        </div>
      </div>
    </div>
  );
};
