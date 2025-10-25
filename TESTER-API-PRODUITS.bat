@echo off
title CYBER TECH - Tester API Produits
color 0A
echo.
echo ========================================
echo    CYBER TECH - TESTER API PRODUITS
echo ========================================
echo.

echo [1/4] Verification du serveur backend...
echo.
echo Test de connexion au serveur...
curl -s http://localhost:5000/api/products > temp_response.json 2>nul
if %errorlevel% equ 0 (
    echo ✅ Serveur backend accessible
    echo.
    echo [2/4] Analyse de la reponse...
    echo.
    for /f %%i in ('find /c /v "" ^< temp_response.json') do echo Lignes dans la reponse: %%i
    
    echo.
    echo [3/4] Contenu de la reponse:
    echo.
    type temp_response.json
    echo.
    
    echo [4/4] Verification des produits...
    findstr /c:"_id" temp_response.json > nul
    if %errorlevel% equ 0 (
        echo ✅ Produits trouves dans la reponse
    ) else (
        echo ❌ Aucun produit dans la reponse
    )
    
    del temp_response.json 2>nul
) else (
    echo ❌ Serveur backend inaccessible
    echo.
    echo Solutions:
    echo 1. Demarrez le serveur backend avec: DEMARRER-CATEGORIES.bat
    echo 2. Verifiez que le port 5000 est libre
    echo 3. Redemarrez le serveur
)

echo.
echo ========================================
echo    TEST TERMINE
echo ========================================
echo.
echo Si le serveur n'est pas accessible:
echo 1. Utilisez CORRIGER-PRODUITS.bat
echo 2. Ou DEMARRER-CATEGORIES.bat
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
