/**
 * 标题: API Service
 * 说明: 前端 API 调用服务封装
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

// API 基础 URL
const API_BASE_URL = '/api';

/**
 * 通用请求方法
 * @param url 请求路径
 * @param options 请求选项
 * @returns 响应数据
 */
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || '请求失败');
  }

  return data;
}

// ================== 项目相关 API ==================

export interface ProjectDTO {
  id?: number;
  name: string;
  description: string;
  summary?: string;
  status: string;
  icon_name: string;
  icon_color_class: string;
  icon_bg_class: string;
  icon_border_class: string;
  action_label: string;
  action_icon: string;
  repo_url?: string;
  site_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

/**
 * 获取所有项目
 */
export async function getProjects(): Promise<ProjectDTO[]> {
  const response = await request<ApiResponse<ProjectDTO[]>>('/projects');
  return response.data;
}

/**
 * 获取单个项目
 * @param id 项目ID
 */
export async function getProjectById(id: number): Promise<ProjectDTO> {
  const response = await request<ApiResponse<ProjectDTO>>(`/projects/${id}`);
  return response.data;
}

/**
 * 创建项目
 * @param project 项目数据
 */
export async function createProject(project: Partial<ProjectDTO>): Promise<ProjectDTO> {
  const response = await request<ApiResponse<ProjectDTO>>('/projects', {
    method: 'POST',
    body: JSON.stringify(project),
  });
  return response.data;
}

/**
 * 更新项目
 * @param id 项目ID
 * @param project 更新数据
 */
export async function updateProject(id: number, project: Partial<ProjectDTO>): Promise<ProjectDTO> {
  const response = await request<ApiResponse<ProjectDTO>>(`/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(project),
  });
  return response.data;
}

/**
 * 删除项目
 * @param id 项目ID
 */
export async function deleteProject(id: number): Promise<void> {
  await request<ApiResponse<null>>(`/projects/${id}`, {
    method: 'DELETE',
  });
}

/**
 * 批量更新项目排序
 * @param orders 排序数据 [{ id: 1, sort_order: 0 }, ...]
 */
export async function reorderProjects(orders: { id: number; sort_order: number }[]): Promise<void> {
  await request<ApiResponse<null>>('/projects/reorder', {
    method: 'PUT',
    body: JSON.stringify({ orders }),
  });
}

// ================== 认证相关 API ==================

/**
 * 管理员登录
 * @param password 密码
 */
export async function login(password: string): Promise<boolean> {
  try {
    await request<ApiResponse<null>>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * 修改密码
 * @param oldPassword 旧密码
 * @param newPassword 新密码
 */
export async function changePassword(oldPassword: string, newPassword: string): Promise<boolean> {
  try {
    await request<ApiResponse<null>>('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ oldPassword, newPassword }),
    });
    return true;
  } catch {
    return false;
  }
}

