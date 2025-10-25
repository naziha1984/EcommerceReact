@echo off
title CYBER TECH - Nettoyage
color 0C
echo.
echo ========================================
echo    NETTOYAGE CYBER TECH
echo ========================================
echo.
echo Arret de tous les processus...
taskkill /f /im node.exe 2>nul
taskkill /f /im cmd.exe /fi "WINDOWTITLE eq Backend*" 2>nul
taskkill /f /im cmd.exe /fi "WINDOWTITLE eq Frontend*" 2>nul
echo.
echo Nettoyage des ports...
netstat -ano | findstr :5000 | for /f "tokens=5" %%a in ('more') do taskkill /f /pid %%a 2>nul
netstat -ano | findstr :3000 | for /f "tokens=5" %%a in ('more') do taskkill /f /pid %%a 2>nul
echo.
echo ========================================
echo    NETTOYAGE TERMINE !
echo ========================================
echo.
echo Appuyez sur une touche pour continuer...
pause > nul
