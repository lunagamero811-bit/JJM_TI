-- =====================================================================
-- Semilla 005: Métricas de Tráfico Iniciales para el Panel Ejecutivo
-- =====================================================================

INSERT INTO `page_views` (`path`, `referrer`, `device`, `session_hash`, `country`, `city`, `duration_seconds`, `created_at`) VALUES
('/', 'Google Search', 'desktop', SHA2('session_1', 256), 'México', 'CDMX', 180, NOW() - INTERVAL 1 DAY),
('/servicios', 'Google Search', 'desktop', SHA2('session_1', 256), 'México', 'CDMX', 240, NOW() - INTERVAL 1 DAY),
('/servicios/fabrica-de-software', 'Direct', 'desktop', SHA2('session_1', 256), 'México', 'CDMX', 320, NOW() - INTERVAL 1 DAY),
('/servicios/jaqueo-etico', 'LinkedIn', 'mobile', SHA2('session_2', 256), 'México', 'Guadalajara', 190, NOW() - INTERVAL 2 DAY),
('/contacto', 'LinkedIn', 'mobile', SHA2('session_2', 256), 'México', 'Guadalajara', 150, NOW() - INTERVAL 2 DAY),
('/quienes-somos', 'Facebook', 'mobile', SHA2('session_3', 256), 'México', 'Monterrey', 90, NOW() - INTERVAL 3 DAY),
('/servicios/incubadoras-itn', 'Instagram', 'mobile', SHA2('session_4', 256), 'México', 'Puebla', 210, NOW() - INTERVAL 3 DAY),
('/', 'Direct', 'desktop', SHA2('session_5', 256), 'México', 'Querétaro', 110, NOW() - INTERVAL 4 DAY);

