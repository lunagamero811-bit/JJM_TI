-- =====================================================================
-- Migración 008: Feed de Redes Sociales Oficiales
-- =====================================================================

CREATE TABLE IF NOT EXISTS `social_posts` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `network` ENUM('facebook', 'instagram', 'linkedin', 'youtube', 'tiktok', 'whatsapp', 'wechat') NOT NULL,
  `post_url` VARCHAR(255) NOT NULL,
  `content` TEXT NOT NULL,
  `published_at` DATETIME NOT NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  INDEX `idx_social_net` (`network`, `is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

