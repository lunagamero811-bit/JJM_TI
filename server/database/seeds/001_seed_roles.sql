-- =====================================================================
-- Semilla 001: Roles del Sistema
-- =====================================================================

INSERT INTO `roles` (`id`, `name`, `description`) VALUES
(1, 'admin', 'Administrador con acceso total a métricas y catálogo'),
(2, 'editor', 'Editor de contenidos y publicaciones')
ON DUPLICATE KEY UPDATE `description` = VALUES(`description`);

