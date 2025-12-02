-- Migration: create core tables
CREATE DATABASE IF NOT EXISTS `task_manager`;
USE `task_manager`;

CREATE TABLE IF NOT EXISTS `roles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `description` VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS `tenants` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `settings` JSON,
  `createdAt` DATETIME,
  `updatedAt` DATETIME
);

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `passwordHash` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255),
  `roleId` INT,
  `tenantId` INT,
  `isActive` TINYINT(1) DEFAULT 1,
  `isEmailVerified` TINYINT(1) DEFAULT 0,
  `createdAt` DATETIME,
  `updatedAt` DATETIME,
  FOREIGN KEY (roleId) REFERENCES roles(id) ON DELETE SET NULL,
  FOREIGN KEY (tenantId) REFERENCES tenants(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `otp_codes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL,
  `otpHash` VARCHAR(255) NOT NULL,
  `expiresAt` DATETIME NOT NULL,
  `isUsed` TINYINT(1) DEFAULT 0,
  `createdAt` DATETIME,
  `updatedAt` DATETIME,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tenantId` INT,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `budget` DECIMAL(12,2) DEFAULT 0,
  `createdAt` DATETIME,
  `updatedAt` DATETIME
);

CREATE TABLE IF NOT EXISTS `tasks` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `projectId` INT,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `priority` ENUM('low','medium','high') DEFAULT 'medium',
  `status` ENUM('todo','inprogress','done') DEFAULT 'todo',
  `createdAt` DATETIME,
  `updatedAt` DATETIME
);

CREATE TABLE IF NOT EXISTS `clients` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tenantId` INT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255),
  `phone` VARCHAR(100),
  `metadata` JSON,
  `createdAt` DATETIME,
  `updatedAt` DATETIME
);

CREATE TABLE IF NOT EXISTS `employees` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tenantId` INT,
  `userId` INT,
  `skills` JSON,
  `workload` INT DEFAULT 0,
  `createdAt` DATETIME,
  `updatedAt` DATETIME
);
