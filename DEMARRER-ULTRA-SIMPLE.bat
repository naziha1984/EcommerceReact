@echo off
title CYBER TECH - Demarrage Ultra Simple
color 0A
echo.
echo ========================================
echo    CYBER TECH - DEMARRAGE ULTRA SIMPLE
echo ========================================
echo.

echo [1/3] Nettoyage...
taskkill /f /im node.exe 2>nul
echo Processus nettoyes.

echo.
echo [2/3] Demarrage Backend...
start "Backend" cmd /k "cd /d %~dp0backend && echo Backend CYBER TECH && node server-dev.js"
echo Backend demarre sur port 5000.

echo.
echo [3/3] Demarrage Frontend...
start "Frontend" cmd /k "cd /d %~dp0frontend && echo Frontend CYBER TECH && npm start"
echo Frontend demarre sur port 3000.

echo.
echo ========================================
echo    SITE DEMARRE !
echo ========================================
echo.
echo URLs:
echo - Site: http://localhost:3000
echo - API: http://localhost:5000
echo - Admin: admin@cybertech.com / admin123
echo.
echo Fonctionnalites:
echo ✅ Base de donnees persistante
echo ✅ Ajout de produits fonctionnel
echo ✅ Interface admin complete
echo.
echo Le navigateur va s'ouvrir...
timeout /t 10 /nobreak > nul
start http://localhost:3000
echo.
echo Appuyez sur une touche pour fermer...
pause > nul