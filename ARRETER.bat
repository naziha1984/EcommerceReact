@echo off
title CYBER TECH - Arret des serveurs
color 0C
echo.
echo ========================================
echo    ARRET DES SERVEURS CYBER TECH
echo ========================================
echo.
echo Arret des processus Node.js...
taskkill /f /im node.exe 2>nul
echo.
echo Arret des fenetres de serveur...
taskkill /f /im cmd.exe /fi "WINDOWTITLE eq Backend*" 2>nul
taskkill /f /im cmd.exe /fi "WINDOWTITLE eq Frontend*" 2>nul
echo.
echo ========================================
echo    SERVEURS ARRETES !
echo ========================================
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
