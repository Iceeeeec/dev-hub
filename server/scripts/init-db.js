/**
 * 标题: Database Init Script
 * 说明: 数据库初始化脚本，用于执行 init.sql
 * 时间: 2026-01-23
 * @author: zhoujunyu
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// 加载环境变量
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDatabase() {
  let connection;
  try {
    // 创建不指定数据库的连接，以便创建数据库
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      multipleStatements: true // 允许执行多条 SQL 语句
    });

    console.log('✅ 连接到 MySQL 服务器成功');

    // 读取 init.sql 文件
    // 注意：根据文件位置调整路径，脚本在 server/scripts 下，sql 在 server 下
    const sqlPath = path.join(__dirname, '../init.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log('📦 正在执行初始化脚本...');
    
    // 执行 SQL
    await connection.query(sql);

    console.log('✨ 数据库初始化成功！');

  } catch (error) {
    console.error('❌ 数据库初始化失败:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initDatabase();
