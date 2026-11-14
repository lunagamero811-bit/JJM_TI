@echo off
chcp 65001 > nul
echo =====================================================================
echo    JJM Tecnologías Innovadoras S.A. de C.V. - Migraciones Modulares
echo =====================================================================
echo.
echo Ejecutando migraciones independientes (1 por tabla) y semillas...
echo.

if exist "server" (
    call npm run migrate --prefix server
) else (
    echo [ERROR] No se encontró el directorio server/
)

echo.
pause

