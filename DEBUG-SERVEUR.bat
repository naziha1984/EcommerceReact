@echo off
title CYBER TECH - Debug Serveur
color 0C
echo.
echo ========================================
echo    CYBER TECH - DEBUG SERVEUR
echo ========================================
echo.

echo [1/4] Arret des processus...
taskkill /f /im node.exe 2>nul
echo Processus arretes.

echo.
echo [2/4] Verification du fichier server-dev.js...
if exist "backend\server-dev.js" (
    echo ✅ server-dev.js trouve
) else (
    echo ❌ server-dev.js MANQUANT
    pause
    exit
)

echo.
echo [3/4] Verification du fichier de donnees...
if exist "backend\data\products.json" (
    echo ✅ products.json trouve
    for /f %%i in ('find /c /v "" ^< "backend\data\products.json"') do echo Nombre de lignes: %%i
) else (
    echo ❌ products.json MANQUANT
)

echo.
echo [4/4] Demarrage du serveur avec debug...
echo.
echo Demarrage du serveur backend sur le port 5000...
echo.
cd backend
node server-dev.js
echo.
echo Serveur arrete.
pause
