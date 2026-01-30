-- DevHub 数据库初始化脚本
-- 标题: init.sql
-- 说明: 创建 projects 表和 admin_settings 表
-- 时间: 2026-01-14
-- @author: zhoujunyu

-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS devhub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE devhub;

-- 创建 projects 表
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '项目ID',
  name VARCHAR(100) NOT NULL COMMENT '项目名称',
  description TEXT COMMENT '项目描述',
  summary VARCHAR(255) COMMENT '项目摘要',
  status ENUM('Online', 'Idle', 'Error', 'CodeOnly') DEFAULT 'Online' COMMENT '项目状态',
  icon_name VARCHAR(50) DEFAULT 'Globe' COMMENT '图标名称',
  icon_color_class VARCHAR(50) DEFAULT 'text-blue-500' COMMENT '图标颜色类名',
  icon_bg_class VARCHAR(50) DEFAULT 'bg-blue-500/10' COMMENT '图标背景类名',
  icon_border_class VARCHAR(50) DEFAULT 'border-blue-500/20' COMMENT '图标边框类名',
  action_label VARCHAR(50) DEFAULT 'Visit' COMMENT '操作按钮文本',
  action_icon VARCHAR(50) DEFAULT 'ExternalLink' COMMENT '操作图标名称',
  repo_url VARCHAR(255) COMMENT '代码仓库地址',
  site_url VARCHAR(255) COMMENT '网站访问地址',
  sort_order INT DEFAULT 0 COMMENT '排序顺序',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='项目表';

-- 创建管理员设置表
CREATE TABLE IF NOT EXISTS admin_settings (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT '设置ID',
  setting_key VARCHAR(50) NOT NULL UNIQUE COMMENT '设置键',
  setting_value VARCHAR(255) NOT NULL COMMENT '设置值',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='管理员设置表';

-- 插入默认管理员密码（仅当不存在时）
INSERT INTO admin_settings (setting_key, setting_value) VALUES ('admin_password', 'admin')
ON DUPLICATE KEY UPDATE setting_key = setting_key;

