-- =====================================================================
-- Migración 009: Registro de Analítica y Métricas Web (Sin Saturación)
-- =====================================================================

CREATE TABLE IF NOT EXISTS `page_views` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `path` VARCHAR(120) NOT NULL,
  `referrer` VARCHAR(255) NULL,
  `device` ENUM('mobile', 'tablet', 'desktop') NOT NULL DEFAULT 'desktop',
  `session_hash` CHAR(64) NOT NULL,
  `country` VARCHAR(50) DEFAULT 'México',
  `city` VARCHAR(80) DEFAULT 'CDMX',
  `duration_seconds` SMALLINT UNSIGNED DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_pv_created` (`created_at`),
  INDEX `idx_pv_path` (`path`),
  INDEX `idx_pv_device` (`device`),
  INDEX `idx_pv_session` (`session_hash`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

