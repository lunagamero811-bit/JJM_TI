@echo off
chcp 65001 > nul
setlocal enabledelayedexpansion

echo =====================================================================
echo    JJM Tecnologías Innovadoras S.A. de C.V. - Inicializador de Entorno
echo    "Impulsamos tus ideas con tecnología"
echo =====================================================================
echo.

:: 1. Verificar Node.js
echo [1/5] Verificando Node.js y gestor de paquetes...
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js no está instalado en este equipo.
    echo Por favor descarga e instala Node.js 20 LTS o superior desde: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%v in ('node -v') do set NODE_VERSION=%%v
for /f "tokens=*" %%v in ('npm -v') do set NPM_VERSION=%%v
echo  -> Node.js detectado: !NODE_VERSION!
echo  -> npm detectado:     v!NPM_VERSION!
echo.

:: 2. Configurar Git exclude local
echo [2/5] Verificando protección y exclusiones locales de Git...
if exist ".git" (
    if not exist ".git\info" mkdir ".git\info"
    if not exist ".git\info\exclude" (
        echo .agents/ > ".git\info\exclude"
        echo AGENTS.md >> ".git\info\exclude"
    ) else (
        findstr /C:".agents/" ".git\info\exclude" >nul 2>nul
        if %ERRORLEVEL% neq 0 (
            echo .agents/ >> ".git\info\exclude"
            echo AGENTS.md >> ".git\info\exclude"
        )
    )
    echo  -> Exclusiones locales de Git configuradas correctamente.
) else (
    echo  -> Repositorio Git no inicializado aún, omitiendo configuración de Git.
)
echo.

:: 3. Configuración y dependencias del Frontend (client/)
echo [3/5] Configurando Frontend (client/ - React 18 + Vite + Tailwind CSS 3.4)...
if exist "client" (
    if exist "client\.env.example" (
        if not exist "client\.env" (
            copy "client\.env.example" "client\.env" >nul
            echo  -> Creado client\.env a partir de .env.example
        ) else (
            echo  -> client\.env ya existe.
        )
    )
    echo  -> Instalando dependencias de client...
    call npm install --prefix client
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Falló la instalación de dependencias en client.
        pause
        exit /b 1
    )
    echo  -> Frontend listo.
) else (
    echo  -> Directorio client/ aún no generado en el repositorio.
)
echo.

:: 4. Configuración y dependencias del Backend (server/)
echo [4/5] Configurando Backend (server/ - Node.js 20 + Express 5 + MySQL)...
if exist "server" (
    if exist "server\.env.example" (
        if not exist "server\.env" (
            copy "server\.env.example" "server\.env" >nul
            echo  -> Creado server\.env a partir de .env.example
        ) else (
            echo  -> server\.env ya existe.
        )
    )
    echo  -> Instalando dependencias de server...
    call npm install --prefix server
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Falló la instalación de dependencias en server.
        pause
        exit /b 1
    )
    echo  -> Backend listo.
) else (
    echo  -> Directorio server/ aún no generado en el repositorio.
)
echo.

:: 5. Resumen final y comandos útiles
echo =====================================================================
echo    ¡Configuración de JJM Tecnologías Innovadoras Completada con Éxito!
echo =====================================================================
echo.
echo Para levantar el entorno de desarrollo:
echo   • Ejecutar dev.bat (arranca frontend y backend automáticamente)
echo   • O manualmente:
echo       Frontend: npm run dev --prefix client  (http://localhost:5173)
echo       Backend:  npm run dev --prefix server  (http://localhost:3000)
echo.
echo Presiona cualquier tecla para finalizar...
pause >nul
