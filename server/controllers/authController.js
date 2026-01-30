/**
 * 标题: Auth Controller
 * 说明: 认证控制器，处理登录和密码修改
 * 时间: 2026-01-23
 * @author: zhoujunyu
 */

import pool from '../config/database.js';
import dotenv from 'dotenv';

dotenv.config();

// 默认密码（如果数据库中没有密码记录）
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || 'admin';

/**
 * 获取当前密码
 * @returns {Promise<string>} 当前密码
 */
async function getCurrentPassword() {
  try {
    const [rows] = await pool.query(
      'SELECT setting_value FROM admin_settings WHERE setting_key = ?',
      ['admin_password']
    );
    if (rows.length > 0) {
      return rows[0].setting_value;
    }
    // 如果数据库中没有密码，返回默认密码
    return DEFAULT_PASSWORD;
  } catch (error) {
    // 如果表不存在，返回默认密码
    console.log('admin_settings 表可能不存在，使用默认密码');
    return DEFAULT_PASSWORD;
  }
}

/**
 * 保存密码到数据库
 * @param {string} password 新密码
 */
async function savePassword(password) {
  try {
    // 尝试更新密码
    const [result] = await pool.query(
      `INSERT INTO admin_settings (setting_key, setting_value) 
       VALUES ('admin_password', ?) 
       ON DUPLICATE KEY UPDATE setting_value = ?`,
      [password, password]
    );
    return true;
  } catch (error) {
    console.error('保存密码失败:', error);
    return false;
  }
}

/**
 * 登录验证
 */
export const login = async (req, res) => {
  try {
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({
        success: false,
        message: '密码不能为空'
      });
    }
    
    const currentPassword = await getCurrentPassword();
    
    if (password === currentPassword) {
      res.json({
        success: true,
        message: '登录成功'
      });
    } else {
      res.status(401).json({
        success: false,
        message: '密码错误'
      });
    }
  } catch (error) {
    console.error('登录失败:', error);
    res.status(500).json({
      success: false,
      message: '登录失败',
      error: error.message
    });
  }
};

/**
 * 修改密码
 */
export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    
    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: '旧密码和新密码不能为空'
      });
    }
    
    if (newPassword.length < 4) {
      return res.status(400).json({
        success: false,
        message: '新密码长度至少为4位'
      });
    }
    
    const currentPassword = await getCurrentPassword();
    
    // 验证旧密码
    if (oldPassword !== currentPassword) {
      return res.status(401).json({
        success: false,
        message: '当前密码错误'
      });
    }
    
    // 保存新密码
    const saved = await savePassword(newPassword);
    
    if (saved) {
      res.json({
        success: true,
        message: '密码修改成功'
      });
    } else {
      res.status(500).json({
        success: false,
        message: '密码保存失败'
      });
    }
  } catch (error) {
    console.error('修改密码失败:', error);
    res.status(500).json({
      success: false,
      message: '修改密码失败',
      error: error.message
    });
  }
};
