-- =====================================================================
-- Migración 006: Mensajes de Contacto y Buzón de Sugerencias
-- Depende de: services (id) [opcional]
-- =====================================================================

CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `service_id` INT UNSIGNED NULL,
  `message_type` ENUM('solicitud', 'buzon') NOT NULL DEFAULT 'solicitud',
  `full_name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `company` VARCHAR(150) NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('nuevo', 'en_proceso', 'atendido', 'descartado') NOT NULL DEFAULT 'nuevo',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_contact_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE SET NULL,
  INDEX `idx_contact_status` (`status`, `created_at`),
  INDEX `idx_contact_type` (`message_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

