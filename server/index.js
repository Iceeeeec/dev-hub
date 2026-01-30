/**
 * 标题: Server Entry
 * 说明: Express 服务器入口文件
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';
import projectRoutes from './routes/projectRoutes.js';
import authRoutes from './routes/authRoutes.js';

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.SERVER_PORT || 3031;

// 中间件配置
app.use(cors({
  origin: ['http://localhost:3030', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 请求日志中间件
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// API 路由
app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes);

// 健康检查接口
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: '接口不存在'
  });
});

// 全局错误处理
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({
    success: false,
    message: '服务器内部错误',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

/**
 * 启动服务器
 */
const startServer = async () => {
  // 测试数据库连接
  const dbConnected = await testConnection();
  
  if (!dbConnected) {
    console.error('⚠️ 数据库连接失败，服务器将继续启动但功能受限');
  }
  
  app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════╗
║         DevHub API Server Started             ║
╠═══════════════════════════════════════════════╣
║  🚀 Server:  http://localhost:${PORT}            ║
║  📚 API:     http://localhost:${PORT}/api        ║
║  💾 DB:      ${dbConnected ? '✅ Connected' : '❌ Disconnected'}                   ║
╚═══════════════════════════════════════════════╝
    `);
  });
};

startServer();
