@echo off
title CYBER TECH - Tester Categories
color 0A
echo.
echo ========================================
echo    CYBER TECH - TESTER CATEGORIES
echo ========================================
echo.

echo [1/4] Test de l'API Categories...
echo.
echo Test 1: Recuperer toutes les categories
curl -s http://localhost:5000/api/categories
echo.
echo.

echo Test 2: Recuperer toutes les marques
curl -s http://localhost:5000/api/brands
echo.
echo.

echo Test 3: Recuperer les smartphones
curl -s "http://localhost:5000/api/products?category=smartphones"
echo.
echo.

echo Test 4: Recuperer les produits Apple
curl -s "http://localhost:5000/api/products?brand=Apple"
echo.
echo.

echo Test 5: Recuperer les produits tries par prix
curl -s "http://localhost:5000/api/products?sort=price-asc&limit=5"
echo.
echo.

echo Test 6: Statut de la base de donnees
curl -s http://localhost:5000/api/database/status
echo.
echo.

echo ========================================
echo    TESTS TERMINES
echo ========================================
echo.
echo Si vous voyez des erreurs, demarrez le serveur d'abord:
echo 1. Utilisez DEMARRER-CATEGORIES.bat
echo 2. Ou demarrez manuellement le backend
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
