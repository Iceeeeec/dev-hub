/**
 * 标题: Auth Routes
 * 说明: 认证相关 API 路由
 * 时间: 2026-01-23
 * @author: zhoujunyu
 */

import { Router } from 'express';
import { login, changePassword } from '../controllers/authController.js';

const router = Router();

/**
 * @route   POST /api/auth/login
 * @desc    管理员登录
 */
router.post('/login', login);

/**
 * @route   POST /api/auth/change-password
 * @desc    修改密码
 */
router.post('/change-password', changePassword);

export default router;
