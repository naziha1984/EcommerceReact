@echo off
title CYBER TECH - Boutons Neon Corriges
color 0A
echo.
echo ========================================
echo    CYBER TECH - BOUTONS NEON CORRIGES
echo ========================================
echo.

echo [1/4] Nettoyage des processus...
taskkill /f /im node.exe 2>nul
echo Processus nettoyes.

echo.
echo [2/4] Verification des repertoires...
if not exist "backend" (
    echo ERREUR: Dossier backend introuvable
    pause
    exit
)
if not exist "frontend" (
    echo ERREUR: Dossier frontend introuvable
    pause
    exit
)
echo Repertoires verifies.

echo.
echo [3/4] Demarrage Backend...
start "Backend CYBER TECH" cmd /k "cd /d %~dp0backend && echo Backend CYBER TECH demarre... && node server-dev.js"
echo Backend demarre sur port 5000.

echo.
echo [4/4] Demarrage Frontend...
start "Frontend CYBER TECH" cmd /k "cd /d %~dp0frontend && echo Frontend CYBER TECH demarre... && npm start"
echo Frontend demarre sur port 3000.

echo.
echo ========================================
echo    BOUTONS NEON CORRIGES !
echo ========================================
echo.
echo URLs:
echo - Site: http://localhost:3000
echo - API: http://localhost:5000
echo - Admin: admin@cybertech.com / admin123
echo.
echo Corrections appliquees:
echo ✅ Boutons Login/Register avec style neon
echo ✅ Theme High-Tech applique aux formulaires
echo ✅ Couleurs futuristes (bleu neon, cyan)
echo ✅ Images locales (plus d'erreurs via.placeholder.com)
echo ✅ Routes /contact et /about ajoutees
echo ✅ Authentification fonctionnelle
echo ✅ Base de donnees persistante
echo.
echo Le navigateur va s'ouvrir dans 10 secondes...
timeout /t 10 /nobreak > nul
start http://localhost:3000
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
