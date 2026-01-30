/**
 * 标题: Vite Config
 * 说明: Vite 构建配置，包含开发代理
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './'),
    },
  },
  server: {
    port: 3030,
    // 开发代理：将 /api 请求转发到后端服务
    proxy: {
      '/api': {
        target: 'http://localhost:3031',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
