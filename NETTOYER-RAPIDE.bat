@echo off
title CYBER TECH - Nettoyage Rapide
color 0A
echo.
echo ========================================
echo    CYBER TECH - NETTOYAGE RAPIDE
echo ========================================
echo.

echo [1/3] Arret des processus...
taskkill /f /im node.exe 2>nul
echo Processus arretes.

echo.
echo [2/3] Suppression des dossiers dupliques...
if exist "EcommerceReact" (
    echo Suppression du dossier EcommerceReact duplique...
    rmdir /s /q "EcommerceReact" 2>nul
    echo Dossier EcommerceReact supprime.
)

echo.
echo [3/3] Suppression des fichiers redondants...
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
del /q "GUIDE-DEMARRAGE.md" 2>nul
del /q "GUIDE-SIMPLE.md" 2>nul
del /q "COMMENT-DEMARRER.md" 2>nul
del /q "QUICK-START.md" 2>nul
del /q "SOLUTION-IMMEDIATE.md" 2>nul
del /q "RESOLUTION-ERREURS-CHEMINS.md" 2>nul
del /q "DEPANNAGE.md" 2>nul
del /q "STRUCTURE-PROJET.md" 2>nul
del /q "test-phone-validation.js" 2>nul
del /q "TESTER-API.bat" 2>nul
del /q "TESTER-BASE-DONNEES.bat" 2>nul
del /q "VERIFIER.bat" 2>nul
del /q "install-mongodb.bat" 2>nul
del /q "package.json" 2>nul
del /q "package-lock.json" 2>nul
del /q "node_modules" 2>nul
echo Fichiers redondants supprimes.

echo.
echo ========================================
echo    NETTOYAGE RAPIDE TERMINE !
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
