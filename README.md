# JJM Tecnologías Innovadoras S.A. de C.V.

> *"Impulsamos tus ideas con tecnología"*

Plataforma web integral para **JJM Tecnologías Innovadoras**: soluciones digitales, consultoría de alto nivel, certificaciones y desarrollo de talento para empresas y emprendedores.

---

> 📖 **¿Eres un desarrollador nuevo en el proyecto?**  
> Consulta la guía detallada de [**PRIMEROS_PASOS.md**](PRIMEROS_PASOS.md) para conocer la arquitectura, estándares de código, formato de commits y flujo de trabajo.

---

## Inicio Rápido (Windows)

Para cualquier desarrollador que clone el repositorio:

1. **Configuración automática inicial:**
   ```bash
   setup.bat
   ```
   *(Verifica Node.js/npm, genera los `.env` a partir de `.env.example` e instala automáticamente las dependencias de `client/` y `server/`).*

2. **Iniciar servidores de desarrollo:**
   ```bash
   dev.bat
   ```
   *(Levanta el Frontend en `http://localhost:5173` y la API en `http://localhost:3000/api/v1`).*

## Estructura del Proyecto

- `client/`: Aplicación frontend en React 18 + Vite + Tailwind CSS 3.4 (Modo oscuro de alto contraste, Glassmorphism satinado, diseño 100% Mobile-First).
- `server/`: Backend API REST en Node.js 20 LTS + Express 5.x + MySQL / MariaDB (MVC por capas).
- `setup.bat`: Script de inicialización e instalación automatizada en un clic.
- `dev.bat`: Lanzador dual de desarrollo local para frontend y backend.
- `PRIMEROS_PASOS.md`: Manual de onboarding y buenas prácticas para nuevos desarrolladores.

## Requisitos de Entorno

- **Node.js:** >= 20.0.0 LTS
- **npm:** >= 10.0.0
- **Base de Datos:** MySQL 8.0+ / MariaDB 10.6+

---
© JJM Tecnologías Innovadoras, S.A. de C.V. Todos los derechos reservados.
