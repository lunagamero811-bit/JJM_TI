-- =====================================================================
-- Semilla 002: Usuario Administrador Inicial
-- Email: admin@jjm.com.mx / Password: Admin123!*
-- =====================================================================

INSERT INTO `users` (`id`, `role_id`, `name`, `email`, `password_hash`, `is_active`) VALUES
(1, 1, 'Administrador JJM', 'admin@jjm.com.mx', '$2b$10$QU2iQyigD4V1GjwZ9KdyeusfKhbOFMafL56gc3telbfpvw19xaGca', 1)
ON DUPLICATE KEY UPDATE `password_hash` = VALUES(`password_hash`), `name` = VALUES(`name`);

