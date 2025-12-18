@echo off
title CYBER TECH - Demarrage du Projet
color 0A
echo.
echo ========================================
echo    CYBER TECH - DEMARRAGE DU PROJET
echo ========================================
echo.

echo [1/4] Arret des processus existants...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul
echo Processus arretes.
echo.

echo [2/4] Verification des dependances...
echo.
cd backend
if not exist "node_modules" (
    echo Installation des dependances backend...
    call npm install
) else (
    echo Dependances backend OK.
)
cd ..
echo.

cd frontend
if not exist "node_modules" (
    echo Installation des dependances frontend...
    call npm install
) else (
    echo Dependances frontend OK.
)
cd ..
echo.

echo [3/4] Demarrage du serveur backend...
echo.
start "Backend Server" /min cmd /c "cd backend && node server-dev.js"
timeout /t 3 /nobreak >nul
echo Backend demarre sur http://localhost:5000
echo.

echo [4/4] Demarrage du serveur frontend...
echo.
start "Frontend Server" cmd /c "cd frontend && npm start"
echo Frontend demarre sur http://localhost:3000
echo.

echo ========================================
echo    PROJET DEMARRE AVEC SUCCES !
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Les fenetres de serveur sont ouvertes.
echo Fermez-les pour arreter les serveurs.
echo.
echo Appuyez sur une touche pour fermer cette fenetre...
pause > nul

