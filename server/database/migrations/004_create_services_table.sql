-- =====================================================================
-- Migración 004: Catálogo de Servicios Oficiales (14 Líneas)
-- Depende de: service_categories (id)
-- =====================================================================

CREATE TABLE IF NOT EXISTS `services` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT UNSIGNED NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `slug` VARCHAR(150) NOT NULL UNIQUE,
  `badge` VARCHAR(50) NULL,
  `summary` VARCHAR(300) NOT NULL,
  `description` TEXT NOT NULL,
  `modality` ENUM('presencial', 'remoto', 'hibrido') DEFAULT 'remoto',
  `is_featured` TINYINT(1) DEFAULT 0,
  `sort_order` SMALLINT UNSIGNED DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_services_category` FOREIGN KEY (`category_id`) REFERENCES `service_categories` (`id`) ON DELETE RESTRICT,
  INDEX `idx_services_slug` (`slug`),
  INDEX `idx_services_cat` (`category_id`, `is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

