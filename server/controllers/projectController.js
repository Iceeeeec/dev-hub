/**
 * 标题: Project Controller
 * 说明: 项目控制器，处理 CRUD HTTP 请求
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import Project from '../models/Project.js';

/**
 * 获取所有项目
 */
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.findAll();
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    console.error('获取项目列表失败:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
};

/**
 * 获取单个项目
 */
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: '项目不存在'
      });
    }
    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('获取项目详情失败:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
};

/**
 * 创建项目
 */
export const createProject = async (req, res) => {
  try {
    const insertId = await Project.create(req.body);
    const newProject = await Project.findById(insertId);
    res.status(201).json({
      success: true,
      message: '项目创建成功',
      data: newProject
    });
  } catch (error) {
    console.error('创建项目失败:', error);
    res.status(500).json({
      success: false,
      message: '创建项目失败'
    });
  }
};

/**
 * 更新项目
 */
export const updateProject = async (req, res) => {
  try {
    const affected = await Project.update(req.params.id, req.body);
    if (affected === 0) {
      return res.status(404).json({
        success: false,
        message: '项目不存在或未做修改'
      });
    }
    const updatedProject = await Project.findById(req.params.id);
    res.json({
      success: true,
      message: '项目更新成功',
      data: updatedProject
    });
  } catch (error) {
    console.error('更新项目失败:', error);
    res.status(500).json({
      success: false,
      message: '更新项目失败'
    });
  }
};

/**
 * 删除项目
 */
export const deleteProject = async (req, res) => {
  try {
    const affected = await Project.delete(req.params.id);
    if (affected === 0) {
      return res.status(404).json({
        success: false,
        message: '项目不存在'
      });
    }
    res.json({
      success: true,
      message: '项目删除成功'
    });
  } catch (error) {
    console.error('删除项目失败:', error);
    res.status(500).json({
      success: false,
      message: '删除项目失败'
    });
  }
};

/**
 * 批量更新项目排序
 */
export const reorderProjects = async (req, res) => {
  try {
    const { orders } = req.body; // [{ id: 1, sort_order: 0 }, { id: 2, sort_order: 1 }, ...]
    
    if (!Array.isArray(orders)) {
      return res.status(400).json({
        success: false,
        message: '参数格式错误'
      });
    }

    // 批量更新排序
    for (const item of orders) {
      await Project.update(item.id, { sort_order: item.sort_order });
    }

    res.json({
      success: true,
      message: '排序更新成功'
    });
  } catch (error) {
    console.error('更新排序失败:', error);
    res.status(500).json({
      success: false,
      message: '更新排序失败'
    });
  }
};
