-- 版本: 001
-- 说明: 创建项目数据库（首次本地搭建时执行一次）
-- 执行: mysql -u root -p < scripts/db/001-init-database.sql

CREATE DATABASE IF NOT EXISTS awesome_admin
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
