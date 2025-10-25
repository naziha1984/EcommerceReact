@echo off
title CYBER TECH - Categories de Produits
color 0A
echo.
echo ========================================
echo    CYBER TECH - CATEGORIES DE PRODUITS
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
echo [3/4] Demarrage Backend avec Categories...
start "Backend CYBER TECH" cmd /k "cd /d %~dp0backend && echo Backend CYBER TECH avec categories... && node server-dev.js"
echo Backend demarre sur port 5000 avec categories de produits.

echo.
echo [4/4] Demarrage Frontend...
start "Frontend CYBER TECH" cmd /k "cd /d %~dp0frontend && echo Frontend CYBER TECH demarre... && npm start"
echo Frontend demarre sur port 3000.

echo.
echo ========================================
echo    CATEGORIES DE PRODUITS ACTIVE !
echo ========================================
echo.
echo URLs:
echo - Site: http://localhost:3000
echo - API: http://localhost:5000
echo - Admin: admin@cybertech.com / admin123
echo.
echo Categories disponibles:
echo ✅ Smartphones (3 produits)
echo ✅ Laptops (3 produits)
echo ✅ Audio (3 produits)
echo ✅ Tablets (2 produits)
echo ✅ Smartwatches (2 produits)
echo ✅ Gaming (2 produits)
echo.
echo Fonctionnalites:
echo ✅ Filtrage par categorie
echo ✅ Filtrage par marque
echo ✅ Tri par prix, nom, rating
echo ✅ Persistance des donnees
echo ✅ Images locales
echo.
echo Le navigateur va s'ouvrir dans 10 secondes...
timeout /t 10 /nobreak > nul
start http://localhost:3000
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
