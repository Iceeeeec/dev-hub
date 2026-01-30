/**
 * 标题: App
 * 说明: 应用主组件（集成后端 API）
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { Sidebar } from './components/Sidebar';
import { SortableProjectCard } from './components/SortableProjectCard';
import { AuthorProfile } from './components/AuthorProfile';
import { Settings } from './components/Settings';
import { AddProjectModal } from './components/AddProjectModal';
import { LoginModal } from './components/LoginModal';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ShareModal } from './components/ShareModal';
import { ProjectDetail } from './components/ProjectDetail';
import { Project, ProjectStatus } from './types';
import { 
  Search, Bell, Plus, Plus as AddIcon, Languages, Sun, Moon, 
  Globe, ExternalLink, LucideIcon, Loader2,
  BookOpen, ShoppingCart, Server, Database, Code, Layout,
  Smartphone, Terminal, Cloud, Cpu, BarChart2, Activity, Settings as SettingsIcon,
  Gamepad2, Monitor, Music, Film, Camera, Palette, MessageSquare, Rss, Zap
} from 'lucide-react';
import { useI18n } from './contexts/I18nContext';
import { useTheme } from './contexts/ThemeContext';
import { 
  getProjects, 
  createProject as apiCreateProject, 
  updateProject as apiUpdateProject, 
  deleteProject as apiDeleteProject,
  reorderProjects as apiReorderProjects,
  login as apiLogin,
  changePassword as apiChangePassword,
  ProjectDTO 
} from './services/api';

// 图标名称到组件的映射
const ICON_MAP: Record<string, LucideIcon> = {
  Globe, BookOpen, ShoppingCart, Server, Database, Code, Layout,
  Smartphone, Terminal, Cloud, Cpu, BarChart2, Activity,
  ExternalLink, Settings: SettingsIcon,
  Gamepad2, Monitor, Music, Film, Camera, Palette, MessageSquare, Rss, Zap
};

/**
 * 将后端 DTO 转换为前端 Project 类型
 */
const dtoToProject = (dto: ProjectDTO): Project => ({
  id: String(dto.id),
  name: dto.name,
  description: dto.description,
  summary: dto.summary,
  status: dto.status as ProjectStatus,
  icon: ICON_MAP[dto.icon_name] || Globe,
  iconColorClass: dto.icon_color_class,
  iconBgClass: dto.icon_bg_class,
  iconBorderClass: dto.icon_border_class,
  actionLabel: dto.action_label,
  actionIcon: ICON_MAP[dto.action_icon] || ExternalLink,
  repoUrl: dto.repo_url,
  siteUrl: dto.site_url,
});

/**
 * 获取图标名称
 */
const getIconName = (icon: LucideIcon): string => {
  for (const [name, component] of Object.entries(ICON_MAP)) {
    if (component === icon) return name;
  }
  return 'Globe';
};

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState('dashboard');
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Auth & Modal States
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('devhub_is_admin') === 'true';
  });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  
  // New Modal States
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; projectId: string | null; projectName: string }>({
    isOpen: false,
    projectId: null,
    projectName: ''
  });
  
  const [shareModal, setShareModal] = useState<{ isOpen: boolean; project: Project | null }>({
    isOpen: false,
    project: null
  });
  
  const [isDeleting, setIsDeleting] = useState(false);

  // Edit State
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  // Detail State
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { language, setLanguage, t } = useI18n();
  const { theme, setTheme } = useTheme();

  // 拖拽传感器配置
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 移动 8px 后才开始拖拽，避免误触
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  /**
   * 加载项目数据
   */
  const loadProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getProjects();
      setProjects(data.map(dtoToProject));
    } catch (err) {
      console.error('加载失败:', err);
      // 如果是连接错误，加载一些本地数据作为备用，或者显示错误
      // 这里简单处理为显示错误
      setError('Connection failed');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 初始化加载项目
  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  /**
   * 切换语言
   */
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  /**
   * 切换主题
   */
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  /**
   * 处理登录
   */
  const handleLogin = async (password: string): Promise<boolean> => {
    const success = await apiLogin(password);
    if (success) {
      setIsAuthenticated(true);
      localStorage.setItem('devhub_is_admin', 'true');
      return true;
    }
    return false;
  };

  /**
   * 处理登出
   */
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('devhub_is_admin');
  };

  /**
   * 处理修改密码
   */
  const handleChangePassword = async (oldPassword: string, newPassword: string): Promise<boolean> => {
    return await apiChangePassword(oldPassword, newPassword);
  };

  /**
   * 处理导航
   */
  const handleNavigate = (view: string) => {
    if (view === 'changePassword') {
      setIsChangePasswordModalOpen(true);
    } else {
      setCurrentView(view);
    }
  };

  /**
   * 处理创建或更新项目
   */
  const handleCreateOrUpdateProject = async (
    name: string, 
    description: string, 
    summary: string,
    status: ProjectStatus, 
    icon: LucideIcon, 
    repoUrl: string, 
    siteUrl: string
  ) => {
    try {
      const projectData = {
        name,
        description,
        summary: summary || null,
        status,
        icon_name: getIconName(icon),
        icon_color_class: 'text-blue-500',
        icon_bg_class: 'bg-blue-500/10',
        icon_border_class: 'border-blue-500/20',
        action_label: 'Visit',
        action_icon: 'ExternalLink',
        repo_url: repoUrl || null,
        site_url: siteUrl || null,
      };

      if (editingProject) {
        // 更新已有项目
        const dto = await apiUpdateProject(Number(editingProject.id), projectData);
        setProjects(prev => prev.map(p => p.id === editingProject.id ? dtoToProject(dto) : p));
      } else {
        // 创建新项目
        const dto = await apiCreateProject(projectData);
        setProjects(prev => [dtoToProject(dto), ...prev]);
      }
      
      setIsAddModalOpen(false);
      setEditingProject(null);
    } catch (err) {
      console.error('保存失败:', err);
      // 可以添加 Toast 提示
    }
  };

  /**
   * 打开编辑模态框
   */
  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setIsAddModalOpen(true);
  };

  /**
   * 打开删除确认框
   */
  const handleDeleteClick = (id: string) => {
    const project = projects.find(p => p.id === id);
    if (project) {
      setDeleteConfirm({
        isOpen: true,
        projectId: id,
        projectName: project.name
      });
    }
  };

  /**
   * 执行删除
   */
  const handleConfirmDelete = async () => {
    if (!deleteConfirm.projectId) return;
    
    setIsDeleting(true);
    try {
      await apiDeleteProject(Number(deleteConfirm.projectId));
      setProjects(prev => prev.filter(p => p.id !== deleteConfirm.projectId));
      setDeleteConfirm({ isOpen: false, projectId: null, projectName: '' });
    } catch (err) {
      console.error('删除失败:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  /**
   * 打开添加模态框
   */
  const openAddModal = () => {
    setEditingProject(null);
    setIsAddModalOpen(true);
  };

  /**
   * 打开分享模态框
   */
  const handleShareProject = (project: Project) => {
    setShareModal({
      isOpen: true,
      project: project
    });
  };

  /**
   * 处理拖拽结束
   */
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      // 找到拖拽项目在过滤后列表中的位置
      const oldIndex = filteredProjects.findIndex(p => p.id === active.id);
      const newIndex = filteredProjects.findIndex(p => p.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        // 重新排列过滤后的列表
        const newFilteredOrder = arrayMove(filteredProjects, oldIndex, newIndex);
        
        // 更新完整的 projects 列表
        const newProjects = [...projects];
        newFilteredOrder.forEach((filteredProject, index) => {
          const projectIndex = newProjects.findIndex(p => p.id === filteredProject.id);
          if (projectIndex !== -1) {
            newProjects[projectIndex] = { ...newProjects[projectIndex] };
          }
        });
        
        // 重新排序，先更新本地状态
        const reorderedProjects = arrayMove(projects, 
          projects.findIndex(p => p.id === active.id),
          projects.findIndex(p => p.id === over.id)
        );
        setProjects(reorderedProjects);

        // 调用 API 保存排序
        try {
          const orders = reorderedProjects.map((p, index) => ({
            id: Number(p.id),
            sort_order: index
          }));
          await apiReorderProjects(orders);
        } catch (error) {
          console.error('保存排序失败:', error);
          // 可选：回滚到原始顺序
        }
      }
    }
  };

  // 过滤项目逻辑
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesFilter = activeFilter === 'All' || project.status === activeFilter;
      const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [projects, activeFilter, searchQuery]);

  // 计算各状态数量
  const counts = useMemo(() => {
    return {
      All: projects.length,
      Online: projects.filter(p => p.status === 'Online').length,
      Idle: projects.filter(p => p.status === 'Idle').length,
      Error: projects.filter(p => p.status === 'Error').length,
      CodeOnly: projects.filter(p => p.status === 'CodeOnly').length,
    };
  }, [projects]);

  // 渲染主内容
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-64">
           <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-64 text-red-500">
           <Database className="w-12 h-12 mb-4 opacity-50" />
           <p className="font-medium">无法连接到后端服务</p>
           <p className="text-sm opacity-70 mt-2">请确保后端 API 服务器正在运行 (端口 3031)</p>
           <button 
             onClick={loadProjects}
             className="mt-4 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-sm"
           >
             重试
           </button>
        </div>
      );
    }

    if (currentView === 'authorProfile') {
      return <AuthorProfile />;
    }

    if (currentView === 'settings') {
      return <Settings />;
    }

    if (currentView === 'projectDetail' && selectedProject) {
      return (
        <ProjectDetail 
          project={selectedProject}
          onBack={() => {
            setSelectedProject(null);
            setCurrentView('dashboard');
          }}
          onEdit={handleEditProject}
          onShare={handleShareProject}
        />
      );
    }

    if (currentView === 'dashboard') {
      return (
        <div className="max-w-7xl mx-auto pb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-slide-up">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{t('sidebar.dashboard')}</h2>
              <p className="text-slate-500 dark:text-slate-400">Monitor your deployed services</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex bg-slate-100 dark:bg-[#1e2936] p-1 rounded-full border border-slate-200 dark:border-slate-800/50">
                {['All', 'Online', 'Idle', 'Error', 'CodeOnly'].map((filter) => (
                  <FilterButton 
                    key={filter}
                    label={t(`filters.${filter.toLowerCase()}`)}
                    count={counts[filter as keyof typeof counts]}
                    statusColor={
                      filter === 'Online' ? 'bg-emerald-500' :
                      filter === 'Idle' ? 'bg-amber-500' :
                      filter === 'Error' ? 'bg-red-500' :
                      filter === 'CodeOnly' ? 'bg-violet-500' : undefined
                    }
                    isActive={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                  />
                ))}
              </div>
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={filteredProjects.map(p => p.id)}
                strategy={rectSortingStrategy}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project, index) => (
                    <div 
                      key={project.id} 
                      className="animate-slide-up group" 
                      style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'both' }}
                    >
                      <SortableProjectCard 
                        project={project} 
                        isAuthenticated={isAuthenticated}
                        isDraggingEnabled={isAuthenticated && activeFilter === 'All' && !searchQuery}
                        onEdit={handleEditProject}
                        onDelete={() => handleDeleteClick(project.id)}
                        onShare={() => handleShareProject(project)}
                        onClick={(p) => {
                          setSelectedProject(p);
                          setCurrentView('projectDetail');
                        }}
                      />
                    </div>
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          ) : (
             <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <Search className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-lg font-medium">No projects found</p>
                <p className="text-sm opacity-60">Try adjusting your search or filters</p>
             </div>
          )}

          {/* 空状态占位符 - 作为添加按钮 - 仅管理员可见 */}
          {(!searchQuery && activeFilter === 'All' && isAuthenticated) && (
            <div 
              onClick={openAddModal}
              className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 flex flex-col items-center justify-center text-center mt-4 cursor-pointer hover:border-slate-400 dark:hover:border-slate-600 transition-colors group animate-scale-in"
            >
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-[#1e2936] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <AddIcon className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-slate-900 dark:text-white font-medium mb-1">{t('empty.title')}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">{t('empty.subtitle')}</p>
            </div>
          )}
          
          {/* 底部间距 */}
          <div className="h-10"></div>
        </div>
      );
    }

    // 其他未完成视图的回退
    return (
      <div className="flex flex-col items-center justify-center h-96 text-slate-400">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center shadow-lg">
            <Cpu className="w-10 h-10 text-slate-400 dark:text-slate-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-2">
            {t(`sidebar.${currentView}`)}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-1">功能开发中...</p>
          <p className="text-sm text-slate-400 dark:text-slate-500">Coming Soon</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display">
      <Sidebar 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        isAuthenticated={isAuthenticated}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogoutClick={handleLogout}
      />
      
      {/* 主内容区 */}
      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark overflow-hidden relative">
        {/* 顶部栏 */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22]/80 backdrop-blur-sm z-10">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 bg-slate-100 dark:bg-[#1e2936] border-none rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                placeholder={t('topbar.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-xs text-slate-400 border border-slate-300 dark:border-slate-600 rounded px-1.5 py-0.5">{t('topbar.command')}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-6">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1e2936] transition-colors"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            
            <button 
              onClick={toggleLanguage}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1e2936] transition-colors"
            >
              <Languages className="w-5 h-5" />
            </button>

            <button className="flex items-center justify-center p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1e2936] transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#111a22]"></span>
            </button>
            
            {/* 添加按钮 - 仅管理员可见 */}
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

        {/* 可滚动内容区 */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {renderContent()}
        </div>
      </main>

      {/* 模态框 */}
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

      <ChangePasswordModal
        isOpen={isChangePasswordModalOpen}
        onClose={() => setIsChangePasswordModalOpen(false)}
        onSubmit={handleChangePassword}
      />

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, projectId: null, projectName: '' })}
        onConfirm={handleConfirmDelete}
        title={t('common.deleteConfirmTitle')}
        message={t('common.deleteConfirmMessage').replace('{name}', deleteConfirm.projectName)}
        confirmText={t('common.delete')}
        cancelText={t('common.cancel')}
        type="danger"
        isLoading={isDeleting}
      />

      <ShareModal
        isOpen={shareModal.isOpen}
        onClose={() => setShareModal({ isOpen: false, project: null })}
        project={shareModal.project}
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

/**
 * 过滤按钮组件
 */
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
