import React, { useState } from 'react';
import { useI18n } from '../contexts/I18nContext';
import { Bell, Mail, Smartphone, Database, Trash2, Info } from 'lucide-react';

export const Settings: React.FC = () => {
  const { t } = useI18n();
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(false);

  const handleClearCache = () => {
    if (window.confirm(t('settings.clearCacheDesc'))) {
      localStorage.clear();
      alert(t('settings.cleared'));
      window.location.reload();
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t('settings.title')}</h1>
        <p className="text-slate-500 dark:text-slate-400">{t('settings.appearanceDesc')}</p>
      </div>

      <div className="space-y-6">
        {/* Notifications Section */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800/50">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-white">{t('settings.notifications')}</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 ml-12">{t('settings.notificationsDesc')}</p>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-400" />
                <span className="text-slate-700 dark:text-slate-300 font-medium">{t('settings.emailAlerts')}</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={emailEnabled}
                  onChange={() => setEmailEnabled(!emailEnabled)}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-slate-400" />
                <span className="text-slate-700 dark:text-slate-300 font-medium">{t('settings.pushNotifications')}</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={pushEnabled}
                  onChange={() => setPushEnabled(!pushEnabled)}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Data & Privacy Section */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800/50">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-white">{t('settings.data')}</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 ml-12">{t('settings.dataDesc')}</p>
          </div>
          
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-slate-700 dark:text-slate-300 font-medium">{t('settings.clearCache')}</span>
                <span className="text-xs text-slate-500 dark:text-slate-500 mt-1">{t('settings.clearCacheDesc')}</span>
              </div>
              <button 
                onClick={handleClearCache}
                className="px-4 py-2 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 text-sm font-medium rounded-lg border border-red-200 dark:border-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                {t('settings.clearButton')}
              </button>
            </div>
          </div>
        </div>

        {/* About / System Info */}
        <div className="bg-slate-50 dark:bg-[#1e2936]/50 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Info className="w-5 h-5 text-slate-400" />
             <div className="text-sm">
               <span className="text-slate-500 dark:text-slate-400 mr-2">{t('settings.about')} DevHub</span>
               <span className="font-mono text-xs bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300">v1.2.0</span>
             </div>
          </div>
          <div className="text-xs text-slate-400 font-mono">
            {t('settings.build')}: 2024.05.28
          </div>
        </div>

      </div>
    </div>
  );
};