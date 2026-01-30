/**
 * 标题: LoginModal
 * 说明: 管理员登录模态框组件
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import React, { useState } from 'react';
import { X, Lock, AlertCircle, Loader2 } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (password: string) => Promise<boolean> | boolean;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const { t } = useI18n();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  /**
   * 处理表单提交
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);
    
    try {
      const result = onLogin(password);
      const success = result instanceof Promise ? await result : result;
      
      if (success) {
        setPassword('');
        setError(false);
        onClose();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 关闭模态框
   */
  const handleClose = () => {
    setPassword('');
    setError(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#16202a] w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all scale-100">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800/50">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('auth.title')}</h3>
          </div>
          <button onClick={handleClose} className="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('auth.password')}</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder={t('auth.placeholder')}
              className={`w-full px-4 py-2.5 bg-slate-50 dark:bg-[#111a22] border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder-slate-400 transition-all ${
                error 
                  ? 'border-red-500 ring-2 ring-red-500/20' 
                  : 'border-slate-200 dark:border-slate-700'
              }`}
              autoFocus
              disabled={isLoading}
            />
            {error && (
              <div className="flex items-center gap-1.5 mt-2 text-sm text-red-500">
                <AlertCircle className="w-4 h-4" />
                <span>{t('auth.error')}</span>
              </div>
            )}
          </div>
          
          <div className="flex gap-3 pt-2">
            <button 
              type="button" 
              onClick={handleClose}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-[#1e2936] transition-colors disabled:opacity-50"
            >
              {t('auth.cancel')}
            </button>
            <button 
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/25 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>...</span>
                </>
              ) : (
                t('auth.login')
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};