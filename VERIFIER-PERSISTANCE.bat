@echo off
title CYBER TECH - Verifier Persistance
color 0A
echo.
echo ========================================
echo    CYBER TECH - VERIFIER PERSISTANCE
echo ========================================
echo.

echo [1/3] Verification du dossier de donnees...
if exist "backend\data" (
    echo ✅ Dossier backend\data existe
) else (
    echo ❌ Dossier backend\data n'existe pas
)

echo.
echo [2/3] Verification du fichier de donnees...
if exist "backend\data\products.json" (
    echo ✅ Fichier products.json existe
    echo.
    echo Contenu du fichier:
    type "backend\data\products.json"
) else (
    echo ❌ Fichier products.json n'existe pas
    echo Les donnees seront creees au premier demarrage
)

echo.
echo [3/3] Test de l'API...
echo Test de l'endpoint /api/database/status...
curl -s http://localhost:5000/api/database/status 2>nul
if %errorlevel% equ 0 (
    echo ✅ API accessible
) else (
    echo ❌ API non accessible - Demarrez le serveur d'abord
)

echo.
echo ========================================
echo    VERIFICATION TERMINEE
echo ========================================
echo.
echo Pour demarrer avec persistance:
echo 1. Utilisez DEMARRER-PERSISTANCE.bat
echo 2. Ou demarrez manuellement le backend
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
