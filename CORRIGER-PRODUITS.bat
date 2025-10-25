@echo off
title CYBER TECH - Corriger Affichage Produits
color 0C
echo.
echo ========================================
echo    CYBER TECH - CORRIGER PRODUITS
echo ========================================
echo.

echo [1/6] Arret de tous les processus...
taskkill /f /im node.exe 2>nul
echo Processus arretes.

echo.
echo [2/6] Verification des dependances backend...
cd backend
if not exist "node_modules" (
    echo Installation des dependances backend...
    npm install
    echo Dependances installees.
) else (
    echo ✅ Dependances backend OK
)
cd ..

echo.
echo [3/6] Verification des dependances frontend...
cd frontend
if not exist "node_modules" (
    echo Installation des dependances frontend...
    npm install
    echo Dependances installees.
) else (
    echo ✅ Dependances frontend OK
)
cd ..

echo.
echo [4/6] Verification du fichier de donnees...
if exist "backend\data\products.json" (
    echo ✅ Fichier de donnees trouve
    for /f %%i in ('find /c /v "" ^< "backend\data\products.json"') do echo Lignes dans products.json: %%i
) else (
    echo ❌ Fichier de donnees MANQUANT
    echo Creation du fichier de donnees...
    if not exist "backend\data" mkdir "backend\data"
    echo [] > "backend\data\products.json"
)

echo.
echo [5/6] Demarrage du serveur backend...
echo.
echo Demarrage du serveur sur le port 5000...
echo.
start "Backend Server" cmd /k "cd backend && node server-dev.js"
echo.
echo Attente du demarrage du serveur...
timeout /t 5 /nobreak > nul

echo.
echo [6/6] Test de l'API...
echo.
echo Test de l'endpoint /api/products...
curl -s http://localhost:5000/api/products > nul
if %errorlevel% equ 0 (
    echo ✅ API fonctionne correctement
) else (
    echo ❌ Probleme avec l'API
    echo.
    echo Solutions possibles:
    echo 1. Verifiez que le port 5000 n'est pas utilise
    echo 2. Redemarrez le serveur backend
    echo 3. Verifiez les dependances
)

echo.
echo ========================================
echo    DIAGNOSTIC TERMINE
echo ========================================
echo.
echo Prochaines etapes:
echo 1. Ouvrez un nouveau terminal
echo 2. Naviguez vers le dossier frontend
echo 3. Lancez: npm start
echo.
echo Ou utilisez le script DEMARRER-CATEGORIES.bat
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
