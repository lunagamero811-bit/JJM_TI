-- =====================================================================
-- Semilla 003: Categorías Oficiales de Servicios
-- =====================================================================

INSERT INTO `service_categories` (`id`, `name`, `slug`, `description`, `icon`, `sort_order`, `is_active`) VALUES
(1, 'Tecnología', 'tecnologia', 'Desarrollo de software a la medida, licenciamiento y mantenimiento de infraestructura.', 'Code2', 1, 1),
(2, 'Seguridad', 'seguridad', 'Jaqueo ético, pruebas de penetración, vigilancia SOC y seguridad perimetral.', 'ShieldAlert', 2, 1),
(3, 'Consultoría y Procesos', 'consultoria-procesos', 'Gestión de proyectos (PMO), optimización de procesos BPM y auditorías integrales.', 'Workflow', 3, 1),
(4, 'Talento y Negocio', 'talento-negocio', 'Incubadoras ITN, planes de carrera ejecutivos y evaluaciones psicológicas NOM-035.', 'Rocket', 4, 1),
(5, 'Capacitación', 'capacitacion', 'Programas de certificación en normas ISO, CMMI, Scrum, PMI y Coaching PNL.', 'GraduationCap', 5, 1)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`), `description` = VALUES(`description`);

