@echo off
title CYBER TECH - Persistance des Donnees
color 0A
echo.
echo ========================================
echo    CYBER TECH - PERSISTANCE DES DONNEES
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
echo [3/4] Demarrage Backend avec Persistance...
start "Backend CYBER TECH" cmd /k "cd /d %~dp0backend && echo Backend CYBER TECH avec persistance... && node server-dev.js"
echo Backend demarre sur port 5000 avec persistance des donnees.

echo.
echo [4/4] Demarrage Frontend...
start "Frontend CYBER TECH" cmd /k "cd /d %~dp0frontend && echo Frontend CYBER TECH demarre... && npm start"
echo Frontend demarre sur port 3000.

echo.
echo ========================================
echo    PERSISTANCE DES DONNEES ACTIVE !
echo ========================================
echo.
echo URLs:
echo - Site: http://localhost:3000
echo - API: http://localhost:5000
echo - Admin: admin@cybertech.com / admin123
echo.
echo Fonctionnalites de persistance:
echo ✅ Donnees sauvegardees dans backend/data/products.json
echo ✅ Images et modifications persistent entre les redemarrages
echo ✅ Ajout de produits sauvegarde automatiquement
echo ✅ Modification de produits sauvegarde automatiquement
echo ✅ Suppression de produits sauvegarde automatiquement
echo ✅ Base de donnees persistante entre les sessions
echo.
echo Le navigateur va s'ouvrir dans 10 secondes...
timeout /t 10 /nobreak > nul
start http://localhost:3000
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
