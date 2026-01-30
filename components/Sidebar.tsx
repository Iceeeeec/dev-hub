import React from 'react';
import { 
  Terminal, 
  LayoutDashboard, 
  Settings,
  Activity,
  Key,
  LogOut,
  User,
  StickyNote,
  Shield,
  ShieldCheck,
  KeyRound
} from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isAuthenticated: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  onNavigate, 
  isAuthenticated,
  onLoginClick,
  onLogoutClick 
}) => {
  const { t } = useI18n();

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] z-20 hidden md:flex h-full">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-primary to-blue-600 w-8 h-8 rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Terminal className="text-white w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">DevHub</h1>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-6">
        {/* General */}
        <div className="flex flex-col gap-1">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('sidebar.general')}</div>
          <NavItem 
            icon={LayoutDashboard} 
            label={t('sidebar.dashboard')} 
            isActive={currentView === 'dashboard'} 
            onClick={() => onNavigate('dashboard')}
          />
          <NavItem 
            icon={Activity} 
            label={t('sidebar.monitoring')} 
            isActive={currentView === 'monitoring'}
            onClick={() => onNavigate('monitoring')}
          />
        </div>

        {/* Tools */}
        <div className="flex flex-col gap-1">
           <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('sidebar.tools')}</div>
           <NavItem 
             icon={Key} 
             label={t('sidebar.apiKeys')} 
             isActive={currentView === 'apiKeys'}
             onClick={() => onNavigate('apiKeys')}
           />
           <NavItem 
             icon={StickyNote} 
             label={t('sidebar.myNotes')} 
             isActive={currentView === 'myNotes'}
             onClick={() => onNavigate('myNotes')}
           />
        </div>

        {/* About */}
        <div className="flex flex-col gap-1">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('sidebar.about')}</div>
          <NavItem 
            icon={User} 
            label={t('sidebar.authorProfile')} 
            isActive={currentView === 'authorProfile'}
            onClick={() => onNavigate('authorProfile')}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800/50 flex flex-col gap-1">
        <NavItem 
          icon={Settings} 
          label={t('sidebar.settings')} 
          isActive={currentView === 'settings'}
          onClick={() => onNavigate('settings')} 
        />
        
        {/* Admin Login/Logout Button */}
        {isAuthenticated ? (
          <>
            <NavItem 
               icon={KeyRound} 
               label={t('sidebar.changePassword')} 
               isActive={currentView === 'changePassword'}
               onClick={() => onNavigate('changePassword')}
            />
            <NavItem 
               icon={LogOut} 
               label={t('sidebar.logout')} 
               onClick={onLogoutClick}
            />
          </>
        ) : (
          <NavItem 
             icon={Shield} 
             label={t('sidebar.adminLogin')} 
             onClick={onLoginClick}
          />
        )}
        
        {/* Author Info Label */}
        <div className="px-3 mt-6 mb-2">
          <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            {t('sidebar.authorInfo')}
          </h3>
        </div>

        <div 
          className="flex items-center gap-3 px-3 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#1e2936] rounded-lg transition-colors group"
          onClick={() => onNavigate('authorProfile')}
        >
          <div 
            className="w-9 h-9 rounded-full bg-cover bg-center ring-2 ring-slate-100 dark:ring-slate-800 group-hover:ring-slate-200 dark:group-hover:ring-slate-700 transition-all"
            style={{ backgroundImage: 'url("https://shuwu-java.oss-cn-chengdu.aliyuncs.com/avatar/1739195886968_头像 (11).png")' }}
          >
             {isAuthenticated && (
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-[#111a22] rounded-full"></div>
             )}
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
               <p className="text-sm font-medium text-slate-900 dark:text-white leading-none truncate">述雾</p>
               {isAuthenticated && <ShieldCheck className="w-3 h-3 text-primary" />}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 truncate">1454131533@qq.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  badge?: string;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, isActive, badge, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative ${
        isActive 
          ? 'bg-primary/10 text-primary' 
          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1e2936] hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'fill-current/20 text-primary' : 'group-hover:text-slate-900 dark:group-hover:text-white transition-colors'}`} strokeWidth={isActive ? 2.5 : 2} />
      <span className="text-sm font-medium truncate">{label}</span>
      
      {badge && (
        <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
           isActive ? 'bg-primary/20 text-primary' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-slate-300 dark:group-hover:bg-slate-600'
        }`}>
          {badge}
        </span>
      )}
      
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full"></div>
      )}
    </button>
  );
};