-- =====================================================================
-- Migración 005: Beneficios, Entregables y Alcances de Servicios (3NF)
-- Depende de: services (id)
-- =====================================================================

CREATE TABLE IF NOT EXISTS `service_features` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `service_id` INT UNSIGNED NOT NULL,
  `feature_type` ENUM('benefit', 'deliverable', 'scope') NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `description` VARCHAR(300) NULL,
  `sort_order` SMALLINT UNSIGNED DEFAULT 0,
  CONSTRAINT `fk_features_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE,
  INDEX `idx_feat_service` (`service_id`, `feature_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

