/**
 * 标题: Project Routes
 * 说明: 项目相关 API 路由
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import { Router } from 'express';
import { 
  getAllProjects, 
  getProjectById, 
  createProject, 
  updateProject, 
  deleteProject,
  reorderProjects
} from '../controllers/projectController.js';

const router = Router();

/**
 * @route   GET /api/projects
 * @desc    获取所有项目
 */
router.get('/', getAllProjects);

/**
 * @route   GET /api/projects/:id
 * @desc    获取单个项目
 */
router.get('/:id', getProjectById);

/**
 * @route   POST /api/projects
 * @desc    创建项目
 */
router.post('/', createProject);

/**
 * @route   PUT /api/projects/reorder
 * @desc    批量更新项目排序
 */
router.put('/reorder', reorderProjects);

/**
 * @route   PUT /api/projects/:id
 * @desc    更新项目
 */
router.put('/:id', updateProject);

/**
 * @route   DELETE /api/projects/:id
 * @desc    删除项目
 */
router.delete('/:id', deleteProject);

export default router;
