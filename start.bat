@echo off
echo ============================================
echo   Application Cimenterie - Demarrage
echo ============================================
echo.
echo Demarrage du serveur backend...
start "Backend API" cmd /k "cd backend && npm run dev"
echo.
echo Attente de 5 secondes...
timeout /t 5 /nobreak >nul
echo.
echo Demarrage du frontend React...
start "Frontend React" cmd /k "cd frontend && npm start"
echo.
echo ============================================
echo   L'application va s'ouvrir dans votre navigateur
echo   Backend: http://localhost:5000
echo   Frontend: http://localhost:3000
echo ============================================
echo.
pause
