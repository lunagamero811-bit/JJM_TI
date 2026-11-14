@echo off
chcp 65001 > nul
echo =====================================================================
echo    JJM Tecnologías Innovadoras S.A. de C.V. - Servidores de Desarrollo
echo =====================================================================
echo.
echo Iniciando Frontend y Backend...
echo.

if exist "server" (
    start "JJM - Backend API (Express 5 :3000)" cmd /k "cd server && npm run dev"
)

if exist "client" (
    start "JJM - Frontend (Vite React :5173)" cmd /k "cd client && npm run dev"
)

echo Los servidores se están ejecutando en ventanas independientes.
echo   • Frontend: http://localhost:5173
echo   • Backend:  http://localhost:3000/api/v1
echo.
pause

