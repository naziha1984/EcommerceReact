@echo off
title CYBER TECH - Nettoyage du Projet
color 0C
echo.
echo ========================================
echo    CYBER TECH - NETTOYAGE DU PROJET
echo ========================================
echo.

echo [1/8] Arret des processus...
taskkill /f /im node.exe 2>nul
echo Processus arretes.

echo.
echo [2/8] Suppression des dossiers dupliques...
if exist "EcommerceReact" (
    echo Suppression du dossier EcommerceReact duplique...
    rmdir /s /q "EcommerceReact" 2>nul
    echo Dossier EcommerceReact supprime.
)

echo.
echo [3/8] Suppression des fichiers de demarrage redondants...
del /q "DEMARRER.bat" 2>nul
del /q "DEMARRER-MANUEL.bat" 2>nul
del /q "DEMARRER-PROPRE.bat" 2>nul
del /q "DEMARRER-SITE.bat" 2>nul
del /q "DEMARRER-FINAL.bat" 2>nul
del /q "DEMARRER-FINAL-CORRIGE.bat" 2>nul
del /q "CORRIGER-ERREURS.bat" 2>nul
del /q "CORRIGER-ERREURS-FINAL.bat" 2>nul
del /q "REDEMARRER-AVEC-PRODUITS.bat" 2>nul
del /q "START-FINAL.bat" 2>nul
del /q "start-all.bat" 2>nul
del /q "start-complete.bat" 2>nul
del /q "start-dev.bat" 2>nul
del /q "start-backend.bat" 2>nul
del /q "start-frontend.bat" 2>nul
del /q "start.bat" 2>nul
del /q "start.sh" 2>nul
del /q "install.bat" 2>nul
del /q "install.sh" 2>nul
echo Fichiers de demarrage redondants supprimes.

echo.
echo [4/8] Suppression des guides redondants...
del /q "GUIDE-DEMARRAGE.md" 2>nul
del /q "GUIDE-SIMPLE.md" 2>nul
del /q "COMMENT-DEMARRER.md" 2>nul
del /q "QUICK-START.md" 2>nul
del /q "SOLUTION-IMMEDIATE.md" 2>nul
del /q "RESOLUTION-ERREURS-CHEMINS.md" 2>nul
del /q "DEPANNAGE.md" 2>nul
del /q "STRUCTURE-PROJET.md" 2>nul
echo Guides redondants supprimes.

echo.
echo [5/8] Suppression des fichiers de test redondants...
del /q "test-phone-validation.js" 2>nul
del /q "TESTER-API.bat" 2>nul
del /q "TESTER-BASE-DONNEES.bat" 2>nul
del /q "VERIFIER.bat" 2>nul
echo Fichiers de test redondants supprimes.

echo.
echo [6/8] Suppression des fichiers backend inutiles...
if exist "backend\addMoreProducts.js" del /q "backend\addMoreProducts.js" 2>nul
if exist "backend\addProductsByCategory.js" del /q "backend\addProductsByCategory.js" 2>nul
if exist "backend\addProductsByCategoryFixed.js" del /q "backend\addProductsByCategoryFixed.js" 2>nul
if exist "backend\seedData.js" del /q "backend\seedData.js" 2>nul
if exist "backend\updateBookImages.js" del /q "backend\updateBookImages.js" 2>nul
if exist "backend\server.js" del /q "backend\server.js" 2>nul
echo Fichiers backend inutiles supprimes.

echo.
echo [7/8] Nettoyage des node_modules...
if exist "node_modules" (
    echo Suppression des node_modules dupliques...
    rmdir /s /q "node_modules" 2>nul
    echo node_modules supprime.
)
if exist "frontend\node_modules" (
    echo Conservation des node_modules du frontend...
)
if exist "backend\node_modules" (
    echo Conservation des node_modules du backend...
)

echo.
echo [8/8] Creation de la structure finale...
echo.
echo Structure finale du projet:
echo.
echo ecommerce-full/
echo ├── backend/                    ← Serveur avec persistance
echo │   ├── data/                   ← Donnees persistantes
echo │   ├── images/                 ← Images des produits
echo │   ├── server-dev.js           ← Serveur principal
echo │   └── ...
echo ├── frontend/                   ← Application React
echo │   ├── src/                    ← Code source
echo │   ├── public/                 ← Fichiers publics
│   └── ...
echo ├── DEMARRER-CATEGORIES.bat     ← Script principal
echo ├── DEMARRER-PERSISTANCE.bat     ← Script avec persistance
echo ├── DEMARRER-ULTRA-SIMPLE.bat   ← Script simple
echo ├── TESTER-CATEGORIES.bat       ← Test des categories
echo ├── VERIFIER-PERSISTANCE.bat    ← Verification persistance
echo ├── NETTOYER.bat                ← Nettoyage rapide
echo ├── ARRETER.bat                 ← Arret des processus
echo ├── GUIDE-DEFINITIF.md          ← Guide principal
echo ├── GUIDE-CATEGORIES.md         ← Guide des categories
echo ├── GUIDE-PERSISTANCE.md        ← Guide de persistance
echo └── README.md                   ← Documentation
echo.

echo ========================================
echo    NETTOYAGE TERMINE !
echo ========================================
echo.
echo Fichiers conserves:
echo ✅ DEMARRER-CATEGORIES.bat      ← Script principal
echo ✅ DEMARRER-PERSISTANCE.bat     ← Script avec persistance
echo ✅ DEMARRER-ULTRA-SIMPLE.bat    ← Script simple
echo ✅ DEMARRER-BOUTONS-NEON.bat    ← Script boutons neon
echo ✅ TESTER-CATEGORIES.bat        ← Test des categories
echo ✅ VERIFIER-PERSISTANCE.bat     ← Verification persistance
echo ✅ NETTOYER.bat                 ← Nettoyage rapide
echo ✅ ARRETER.bat                  ← Arret des processus
echo ✅ GUIDE-DEFINITIF.md           ← Guide principal
echo ✅ GUIDE-CATEGORIES.md          ← Guide des categories
echo ✅ GUIDE-PERSISTANCE.md         ← Guide de persistance
echo ✅ README.md                    ← Documentation
echo.
echo Projet nettoye avec succes !
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
