# Guía de Primeros Pasos — JJM Tecnologías Innovadoras

¡Bienvenido al equipo de desarrollo del proyecto web de **JJM Tecnologías Innovadoras S.A. de C.V.**!

Esta guía rápida está diseñada para que en menos de 3 minutos tengas todo el entorno configurado, corriendo y comprendas las normas de arquitectura sin necesidad de explicaciones adicionales.

---

## 1. Requisitos Previos

Asegúrate de tener instalado en tu computadora:
- **Node.js:** Versión 20 LTS o superior ([Descargar Node.js](https://nodejs.org/)).
- **Git:** Para control de versiones ([Descargar Git](https://git-scm.com/)).
- **MySQL / MariaDB:** Servicio de base de datos corriendo localmente (puerto 3306 por defecto).

---

## 2. Inicialización Automática en 1 Clic (Windows)

Solo tienes que seguir dos pasos:

### Paso 1: Configurar dependencias y entornos
Haz doble clic sobre el archivo:
```bash
setup.bat
```
*¿Qué hace este script automáticamente por ti?*
- Verifica que tengas Node.js y npm listos.
- Configura las exclusiones locales de Git.
- Crea los archivos `.env` en `client/` y `server/` a partir de sus plantillas `.env.example`.
- Instala automáticamente todas las dependencias necesarias de Frontend y Backend.

### Paso 2: Arrancar servidores de desarrollo
Una vez concluido el setup, haz doble clic en:
```bash
dev.bat
```
*Esto abrirá las dos consolas de desarrollo en paralelo:*
- **Frontend (Vite + React):** [http://localhost:5173](http://localhost:5173)
- **Backend (Express 5 API):** [http://localhost:3000/api/v1](http://localhost:3000/api/v1)

---

## 3. Base de Datos y Acceso al Panel de Métricas

### A. Base de Datos (`jjm_ti_db` en XAMPP / MariaDB)
1. Abre phpMyAdmin o tu cliente MySQL (puerto 3306).
2. Crea la base de datos `jjm_ti_db`:
   ```sql
   CREATE DATABASE IF NOT EXISTS jjm_ti_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Ejecutar las migraciones independientes (1 por tabla):
   - **Opción A (Recomendada en 1 clic):** Ejecuta `migrate.bat` (o `npm run migrate --prefix server`). Esto procesará las 9 tablas una a una en orden de dependencias y cargará las semillas sin saturar MySQL.
   - **Opción B (Manual en phpMyAdmin):** Importa los archivos uno por uno desde `server/database/migrations/`:
     1. `001_create_roles_table.sql`
     2. `002_create_users_table.sql`
     3. `003_create_service_categories_table.sql`
     4. `004_create_services_table.sql`
     5. `005_create_service_features_table.sql`
     6. `006_create_contact_messages_table.sql`
     7. `007_create_posts_table.sql`
     8. `008_create_social_posts_table.sql`
     9. `009_create_page_views_table.sql`
     *(Y luego las semillas en `server/database/seeds/`).*

### B. Acceso al Panel Privado de Métricas (Requerimiento de Pestañas.docx)
El sistema incluye inicio de sesión básico para administradores y el panel ejecutivo en una sola pantalla consolidando los 7 requerimientos oficiales:
- **Ruta de Acceso:** [http://localhost:5173/acceso](http://localhost:5173/acceso)
- **Correo:** `admin@jjm.com.mx`
- **Contraseña:** `Admin123!*`
*(Dentro de la pantalla de login hay un botón para autocompletar estas credenciales en un clic).*

---

## 4. Estructura del Proyecto

El repositorio está dividido en dos proyectos independientes:

```
JJM_TI/
├── client/                     # Aplicación Frontend (SPA)
│   ├── src/
│   │   ├── assets/             # Banners, esferas 3D e iconos dorados oficiales
│   │   ├── components/         # Componentes UI atómicos, layouts y secciones
│   │   ├── features/           # Módulos por dominio (servicios, contacto, métricas)
│   │   ├── lib/constants.js    # Fuente única de constantes y datos globales
│   │   ├── styles/presets.js   # Catálogo maestro de estilos (Cards, Forms, Tablas)
│   │   └── pages/              # Vistas principales (Inicio, Quiénes somos, etc.)
│   ├── tailwind.config.js      # Paleta de colores oficial (Navy, Teal, Gold, Bone)
│   └── .env.example            # Plantilla de variables de entorno del cliente
│
├── server/                     # API REST Backend
│   ├── src/
│   │   ├── config/             # env.js (validación Zod) y db.js (pool MySQL)
│   │   ├── controllers/        # Controladores de endpoints
│   │   ├── routes/             # Enrutamiento modular Express 5
│   │   ├── services/           # Lógica de negocio
│   │   └── models/             # Consultas SQL nativas parametrizadas
│   ├── database/migrations/    # Migraciones SQL de las tablas
│   └── .env.example            # Plantilla de credenciales de BD, JWT y SMTP
│
├── setup.bat                   # Inicializador automático del entorno
├── dev.bat                     # Lanzador dual de desarrollo
└── README.md                   # Resumen general del repositorio
```

---

## 4. Reglas Críticas de Desarrollo (Obligatorio Leer)

Para mantener el código limpio, ordenado y libre de errores, todo desarrollador debe respetar estas normas:

### A. Ramas y Commits en Git
1. **Ramas de trabajo:**
   - `main`: Rama de producción (solo código estable).
   - `DEV/CHANGES`: Rama activa de desarrollo y pruebas. **Todo cambio se sube aquí.**
2. **Formato obligatorio de Commits:**
   Todo mensaje de commit debe llevar el formato:
   ```bash
   <TIPO>/MCGG: <descripción del cambio>
   ```
   *Ejemplos:*
   - `FEAT/MCGG: add services filtering by category`
   - `FIX/MCGG: resolve mobile navbar layout overflow`
   - `CHORE/MCGG: update packages in client`

### B. Modularidad y Límite de Líneas (500 - 800 líneas máx)
- **Cero archivos gigantescos:** Ningún archivo debe sobrepasar las **500 a 800 líneas**.
- Si un componente o controlador se acerca a las 500 líneas, debes dividirlo extrayendo subcomponentes a `components/sections/`, hooks a `hooks/` o utilidades a `lib/`.

### C. Estilos y Componentes Maestros (`src/styles/presets.js`)
- **No inventes clases ni repitas cadenas de 30 utilidades de Tailwind.**
- Toda tarjeta, botón, input, tabla o badge se construye importando los moldes de `src/styles/presets.js` y combinando con el helper `cn()`:
  ```jsx
  import { presets } from '@/styles/presets';
  import { cn } from '@/lib/cn';

  <div className={cn(presets.card.interactive, "p-6")}>
  ```

### D. Cero "Magic Strings" y Centralización de Datos (`src/lib/constants.js`)
- **Nunca quemes números telefónicos, correos, enlaces de redes sociales o textos legales dentro de las vistas.**
- Todo dato corporativo se importa desde `client/src/lib/constants.js`. Si algo cambia, se actualiza en una sola línea para toda la web.

### E. Stack Tecnológico Blindado
- **Frontend:** React 18 + JavaScript ES6+ moderno (**NO TypeScript**, **NO archivos .ts / .tsx**).
- **Estilos:** Tailwind CSS 3.4 (`tailwind.config.js`). Prohibido meter styled-components o CSS modules.
- **Backend:** Node.js 20 LTS + Express 5.x ESM.
- **Base de Datos:** MySQL / MariaDB con `mysql2/promise` (consultas SQL nativas parametrizadas con `?`, **NO usar ORMs pesados** como Prisma o TypeORM).

---

## 5. Solución de Problemas Comunes

- **El puerto 5173 o 3000 está ocupado:**
  Cierra el proceso que esté usando el puerto o define un puerto alternativo en tu archivo `.env`.
- **Error de conexión a MySQL:**
  Verifica que tu servicio MySQL local esté encendido (`services.msc`) y revisa que el usuario y contraseña en `server/.env` coincidan con tu configuración local.
- **Cambios en dependencias:**
  Si alguien agrega un paquete nuevo, vuelve a ejecutar `setup.bat` para sincronizar.

---
© JJM Tecnologías Innovadoras, S.A. de C.V. — Impulsamos tus ideas con tecnología.

