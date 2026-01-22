import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { ProjectCard } from './components/ProjectCard';
import { AuthorProfile } from './components/AuthorProfile';
import { Settings } from './components/Settings';
import { AddProjectModal } from './components/AddProjectModal';
import { LoginModal } from './components/LoginModal';
import { PROJECTS } from './constants';
import { Project, ProjectStatus } from './types';
import { Search, Bell, Plus, Plus as AddIcon, Languages, Sun, Moon, Globe, ExternalLink, LucideIcon } from 'lucide-react';
import { useI18n } from './contexts/I18nContext';
import { useTheme } from './contexts/ThemeContext';

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState('dashboard');
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  
  // Auth & Modal States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  // Edit State
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  const { t, language, setLanguage } = useI18n();
  const { theme, setTheme } = useTheme();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleLogin = (password: string): boolean => {
    if (password === 'admin') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleCreateOrUpdateProject = (name: string, description: string, status: ProjectStatus, icon: LucideIcon, repoUrl: string) => {
    if (editingProject) {
      // Update existing
      const updatedProjects = projects.map(p => 
        p.id === editingProject.id 
          ? { ...p, name, description, status, icon, repoUrl: repoUrl || undefined }
          : p
      );
      setProjects(updatedProjects);
      setEditingProject(null);
    } else {
      // Create new
      const newProject: Project = {
        id: Date.now().toString(),
        name,
        description,
        status,
        icon: icon,
        // Default styles for new projects
        iconColorClass: 'text-blue-500',
        iconBgClass: 'bg-blue-500/10',
        iconBorderClass: 'border-blue-500/20',
        actionLabel: 'Visit',
        actionIcon: ExternalLink,
        repoUrl: repoUrl || undefined
      };
      setProjects([newProject, ...projects]);
    }
  };

  const openAddModal = () => {
    setEditingProject(null);
    setIsAddModalOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setIsAddModalOpen(true);
  };

  const handleDeleteProject = (projectId: string) => {
    if (window.confirm(t('actions.delete') + '?')) {
      setProjects(projects.filter(p => p.id !== projectId));
    }
  };

  const handleShareProject = (project: Project) => {
    const url = project.repoUrl || window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      alert(t('actions.shareSuccess'));
    });
  };

  // Filter projects based on status and search query
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      // 1. Status Filter
      if (activeFilter !== 'All') {
        if (activeFilter === 'Online' && project.status !== ProjectStatus.ONLINE) return false;
        if (activeFilter === 'Idle' && project.status !== ProjectStatus.IDLE) return false;
        if (activeFilter === 'Errors' && project.status !== ProjectStatus.ERROR) return false;
      }

      // 2. Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = project.name.toLowerCase().includes(query);
        const matchesDescription = project.description.toLowerCase().includes(query);
        return matchesName || matchesDescription;
      }

      return true;
    });
  }, [activeFilter, searchQuery, projects]);

  const renderContent = () => {
    if (currentView === 'settings') {
      return <Settings />;
    }

    if (currentView === 'authorProfile') {
      return <AuthorProfile />;
    }

    if (currentView === 'dashboard') {
      return (
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <FilterButton 
              label={t('filters.all')} 
              count={searchQuery ? undefined : projects.length}
              isActive={activeFilter === 'All'} 
              onClick={() => setActiveFilter('All')} 
            />
            <FilterButton 
              label={t('filters.online')} 
              statusColor="bg-emerald-500" 
              isActive={activeFilter === 'Online'} 
              onClick={() => setActiveFilter('Online')} 
            />
            <FilterButton 
              label={t('filters.idle')} 
              statusColor="bg-amber-500" 
              isActive={activeFilter === 'Idle'} 
              onClick={() => setActiveFilter('Idle')} 
            />
            <FilterButton 
              label={t('filters.errors')} 
              statusColor="bg-red-500" 
              isActive={activeFilter === 'Errors'} 
              onClick={() => setActiveFilter('Errors')} 
            />
          </div>

          {/* Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProjects.map(project => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  isAuthenticated={isAuthenticated}
                  onEdit={handleEditProject}
                  onDelete={handleDeleteProject}
                  onShare={handleShareProject}
                />
              ))}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <Search className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-lg font-medium">No projects found</p>
                <p className="text-sm opacity-60">Try adjusting your search or filters</p>
             </div>
          )}

          {/* Empty State Placeholder - Acts as Add Button - ONLY VISIBLE TO ADMIN */}
          {(!searchQuery && activeFilter === 'All' && isAuthenticated) && (
            <div 
              onClick={openAddModal}
              className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 flex flex-col items-center justify-center text-center mt-4 cursor-pointer hover:border-slate-400 dark:hover:border-slate-600 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-[#1e2936] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <AddIcon className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-slate-900 dark:text-white font-medium mb-1">{t('empty.title')}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">{t('empty.subtitle')}</p>
            </div>
          )}
          
          {/* Spacing for bottom scrolling */}
          <div className="h-10"></div>
        </div>
      );
    }

    // Fallback for other unfinished views
    return (
      <div className="flex items-center justify-center h-96 text-slate-400">
        <div className="text-center">
           <h2 className="text-xl font-semibold mb-2">{t(`sidebar.${currentView}`)}</h2>
           <p>Coming Soon</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display">
      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        isAuthenticated={isAuthenticated}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogoutClick={handleLogout}
      />
      
      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark overflow-hidden relative">
        {/* Top Bar */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22]/80 backdrop-blur-sm z-10">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input 
                type="text" 
                aria-label="Search" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border-0 bg-slate-100 dark:bg-[#1e2936] rounded-lg leading-5 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm transition-all" 
                placeholder={t('topbar.searchPlaceholder')} 
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-slate-500 text-xs font-mono border border-slate-300 dark:border-slate-700 rounded px-1.5 py-0.5">{t('topbar.command')}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-4">
             {/* Theme Toggle */}
             <button 
              onClick={toggleTheme}
              className="flex items-center justify-center p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1e2936] hover:text-primary transition-colors"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

             <button 
              onClick={toggleLanguage}
              className="flex items-center justify-center p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1e2936] hover:text-primary transition-colors"
              title={language === 'en' ? 'Switch to Chinese' : 'Switch to English'}
            >
              <Languages className="w-5 h-5" />
            </button>

            <button className="flex items-center justify-center p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1e2936] transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#111a22]"></span>
            </button>
            
            {/* Add Button - ONLY VISIBLE TO ADMIN */}
            {isAuthenticated && (
              <button 
                onClick={openAddModal}
                className="bg-primary hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
              >
                <Plus className="w-4 h-4" />
                <span>{t('topbar.newProject')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {renderContent()}
        </div>
      </main>

      {/* Modals */}
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
      />

      <AddProjectModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSubmit={handleCreateOrUpdateProject} 
        projectToEdit={editingProject}
      />
    </div>
  );
};

interface FilterButtonProps {
  label: string;
  count?: number;
  statusColor?: string;
  isActive: boolean;
  onClick: () => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ label, count, statusColor, isActive, onClick }) => {
  if (isActive) {
    return (
      <button 
        onClick={onClick}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200 dark:bg-[#233648] text-slate-700 dark:text-white text-sm font-medium whitespace-nowrap border border-transparent hover:border-slate-400 dark:hover:border-slate-500 transition-all"
      >
        {statusColor && <span className={`w-2 h-2 rounded-full ${statusColor}`}></span>}
        {label}
        {count !== undefined && (
          <span className="bg-slate-300 dark:bg-slate-600 text-xs px-1.5 rounded-full min-w-[20px] text-center">{count}</span>
        )}
      </button>
    );
  }

  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-transparent border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-sm font-medium whitespace-nowrap hover:bg-slate-100 dark:hover:bg-[#1e2936] transition-all"
    >
      {statusColor && <span className={`w-2 h-2 rounded-full ${statusColor}`}></span>}
      {label}
      {count !== undefined && (
        <span className="bg-slate-200 dark:bg-slate-700 text-xs px-1.5 rounded-full min-w-[20px] text-center">{count}</span>
      )}
    </button>
  );
};

export default App;