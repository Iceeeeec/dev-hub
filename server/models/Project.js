/**
 * 标题: Project Model
 * 说明: 项目数据模型，封装 CRUD 操作
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import pool from '../config/database.js';

class Project {
  /**
   * 获取所有项目（按排序字段排序）
   */
  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC');
    return rows;
  }

  /**
   * 根据 ID 获取项目
   */
  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
    return rows[0];
  }

  /**
   * 创建项目
   */
  static async create(project) {
    const { 
      name, description, summary, status, icon_name, 
      icon_color_class, icon_bg_class, icon_border_class, 
      action_label, action_icon, repo_url, site_url 
    } = project;

    const [result] = await pool.query(
      `INSERT INTO projects (
        name, description, summary, status, icon_name, 
        icon_color_class, icon_bg_class, icon_border_class, 
        action_label, action_icon, repo_url, site_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, description, summary, status, icon_name, 
        icon_color_class, icon_bg_class, icon_border_class, 
        action_label, action_icon, repo_url, site_url
      ]
    );
    
    return result.insertId;
  }

  /**
   * 更新项目
   */
  static async update(id, project) {
    const fields = [];
    const values = [];

    // 动态构建更新语句
    Object.keys(project).forEach(key => {
      if (project[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(project[key]);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE projects SET ${fields.join(', ')} WHERE id = ?`;
    
    const [result] = await pool.query(sql, values);
    return result.affectedRows;
  }

  /**
   * 删除项目
   */
  static async delete(id) {
    const [result] = await pool.query('DELETE FROM projects WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

export default Project;
