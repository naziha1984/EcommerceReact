@echo off
title CYBER TECH - Demarrage Simple
color 0A
echo.
echo ========================================
echo    CYBER TECH - DEMARRAGE SIMPLE
echo ========================================
echo.

echo [1/3] Arret des processus...
taskkill /f /im node.exe 2>nul
echo Processus arretes.

echo.
echo [2/3] Demarrage du serveur backend...
echo.
cd backend
echo Demarrage du serveur sur le port 5000...
echo.
node server-dev.js
echo.
echo Serveur arrete.
echo.

echo [3/3] Retour au repertoire principal...
cd ..
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
