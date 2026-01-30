/**
 * 标题: ConfirmDialog
 * 说明: 通用确认对话框组件
 * 时间: 2026-01-23
 * @author: zhoujunyu
 */

import React from 'react';
import { X, AlertTriangle, Info } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'info';
  isLoading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText,
  cancelText,
  type = 'info',
  isLoading = false
}) => {
  const { t } = useI18n(); // 备用，虽然大部分文本通过 props 传入

  if (!isOpen) return null;

  const isDanger = type === 'danger';

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#16202a] w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all scale-100">
        <div className="p-6 text-center">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
            isDanger ? 'bg-red-100 text-red-500 dark:bg-red-500/10' : 'bg-blue-100 text-blue-500 dark:bg-blue-500/10'
          }`}>
            {isDanger ? <AlertTriangle className="w-6 h-6" /> : <Info className="w-6 h-6" />}
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{message}</p>
        </div>
        
        <div className="flex border-t border-slate-100 dark:border-slate-800">
          <button 
            type="button" 
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 px-4 py-3 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-[#1e2936] transition-colors border-r border-slate-100 dark:border-slate-800"
          >
            {cancelText || 'Cancel'}
          </button>
          <button 
            type="button" 
            onClick={onConfirm}
            disabled={isLoading}
            className={`flex-1 px-4 py-3 font-medium hover:opacity-90 transition-opacity ${
              isDanger ? 'text-red-500 bg-red-50 dark:bg-red-500/5' : 'text-primary bg-primary/5'
            }`}
          >
            {isLoading ? '...' : (confirmText || 'Confirm')}
          </button>
        </div>
      </div>
    </div>
  );
};
