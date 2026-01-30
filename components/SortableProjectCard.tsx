/**
 * 标题: SortableProjectCard
 * 说明: 可拖拽排序的项目卡片包装组件
 * 时间: 2026-01-30
 * @author: zhoujunyu
 */

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ProjectCard } from './ProjectCard';
import { Project } from '../types';
import { GripVertical } from 'lucide-react';

interface SortableProjectCardProps {
  project: Project;
  isAuthenticated: boolean;
  isDraggingEnabled: boolean;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
  onShare: (project: Project) => void;
  onClick: (project: Project) => void;
}

export const SortableProjectCard: React.FC<SortableProjectCardProps> = ({
  project,
  isAuthenticated,
  isDraggingEnabled,
  onEdit,
  onDelete,
  onShare,
  onClick
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: project.id,
    disabled: !isDraggingEnabled
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : 'auto',
  };

  return (
    <div ref={setNodeRef} style={style} className="relative">
      {/* 拖拽手柄 - 仅管理员可见 */}
      {isDraggingEnabled && (
        <div
          {...attributes}
          {...listeners}
          className="absolute -left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-grab active:cursor-grabbing shadow-sm opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
          title="拖拽排序"
        >
          <GripVertical className="w-4 h-4" />
        </div>
      )}
      
      <ProjectCard
        project={project}
        isAuthenticated={isAuthenticated}
        onEdit={onEdit}
        onDelete={onDelete}
        onShare={onShare}
        onClick={onClick}
      />
    </div>
  );
};
