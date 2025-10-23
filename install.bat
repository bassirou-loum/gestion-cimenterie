@echo off
echo ============================================
echo   Installation des dependances
echo ============================================
echo.
echo Installation des dependances backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Erreur lors de l'installation backend
    pause
    exit /b %errorlevel%
)
echo.
echo Installation des dependances frontend...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Erreur lors de l'installation frontend
    pause
    exit /b %errorlevel%
)
cd ..
echo.
echo ============================================
echo   Installation terminee avec succes!
echo ============================================
echo.
echo Pour demarrer l'application:
echo   - Double-cliquez sur start.bat
echo   - OU executez manuellement:
echo       Terminal 1: cd backend ^&^& npm run dev
echo       Terminal 2: cd frontend ^&^& npm start
echo.
pause
