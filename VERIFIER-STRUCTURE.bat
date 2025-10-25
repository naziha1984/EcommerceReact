@echo off
title CYBER TECH - Verifier Structure
color 0A
echo.
echo ========================================
echo    CYBER TECH - VERIFIER STRUCTURE
echo ========================================
echo.

echo [1/4] Verification de la structure du projet...
echo.
echo Structure actuelle:
echo.
echo ecommerce-full/
echo ├── backend/                    ← Serveur avec persistance
echo │   ├── data/                   ← Donnees persistantes
echo │   ├── images/                 ← Images des produits
echo │   ├── server-dev.js           ← Serveur principal
echo │   ├── controllers/            ← Controleurs
echo │   ├── middleware/             ← Middleware
echo │   ├── models/                 ← Modeles
echo │   └── routes/                 ← Routes
echo ├── frontend/                   ← Application React
echo │   ├── src/                    ← Code source
echo │   ├── public/                 ← Fichiers publics
echo │   └── build/                  ← Build de production
echo └── Scripts et Guides...
echo.

echo [2/4] Verification des scripts principaux...
if exist "DEMARRER-CATEGORIES.bat" (
    echo ✅ DEMARRER-CATEGORIES.bat      ← Script principal
) else (
    echo ❌ DEMARRER-CATEGORIES.bat      ← MANQUANT
)

if exist "DEMARRER-PERSISTANCE.bat" (
    echo ✅ DEMARRER-PERSISTANCE.bat     ← Script avec persistance
) else (
    echo ❌ DEMARRER-PERSISTANCE.bat     ← MANQUANT
)

if exist "DEMARRER-ULTRA-SIMPLE.bat" (
    echo ✅ DEMARRER-ULTRA-SIMPLE.bat    ← Script simple
) else (
    echo ❌ DEMARRER-ULTRA-SIMPLE.bat    ← MANQUANT
)

if exist "DEMARRER-BOUTONS-NEON.bat" (
    echo ✅ DEMARRER-BOUTONS-NEON.bat    ← Script boutons neon
) else (
    echo ❌ DEMARRER-BOUTONS-NEON.bat    ← MANQUANT
)

echo.
echo [3/4] Verification des scripts de test...
if exist "TESTER-CATEGORIES.bat" (
    echo ✅ TESTER-CATEGORIES.bat        ← Test des categories
) else (
    echo ❌ TESTER-CATEGORIES.bat        ← MANQUANT
)

if exist "VERIFIER-PERSISTANCE.bat" (
    echo ✅ VERIFIER-PERSISTANCE.bat     ← Verification persistance
) else (
    echo ❌ VERIFIER-PERSISTANCE.bat     ← MANQUANT
)

echo.
echo [4/4] Verification des guides...
if exist "GUIDE-DEFINITIF.md" (
    echo ✅ GUIDE-DEFINITIF.md           ← Guide principal
) else (
    echo ❌ GUIDE-DEFINITIF.md           ← MANQUANT
)

if exist "GUIDE-CATEGORIES.md" (
    echo ✅ GUIDE-CATEGORIES.md          ← Guide des categories
) else (
    echo ❌ GUIDE-CATEGORIES.md          ← MANQUANT
)

if exist "GUIDE-PERSISTANCE.md" (
    echo ✅ GUIDE-PERSISTANCE.md         ← Guide de persistance
) else (
    echo ❌ GUIDE-PERSISTANCE.md         ← MANQUANT
)

if exist "GUIDE-NETTOYAGE.md" (
    echo ✅ GUIDE-NETTOYAGE.md           ← Guide de nettoyage
) else (
    echo ❌ GUIDE-NETTOYAGE.md           ← MANQUANT
)

echo.
echo ========================================
echo    VERIFICATION TERMINEE
echo ========================================
echo.
echo Scripts de demarrage:
echo - DEMARRER-CATEGORIES.bat      ← Script principal (recommandé)
echo - DEMARRER-PERSISTANCE.bat     ← Script avec persistance
echo - DEMARRER-ULTRA-SIMPLE.bat    ← Script simple
echo - DEMARRER-BOUTONS-NEON.bat    ← Script boutons neon
echo.
echo Scripts de test:
echo - TESTER-CATEGORIES.bat        ← Test des categories
echo - VERIFIER-PERSISTANCE.bat     ← Verification persistance
echo.
echo Scripts de nettoyage:
echo - NETTOYER.bat                 ← Nettoyage rapide
echo - NETTOYER-PROJET.bat          ← Nettoyage complet
echo - NETTOYER-RAPIDE.bat          ← Nettoyage rapide
echo.
echo Scripts d'arret:
echo - ARRETER.bat                  ← Arret des processus
echo.
echo Guides:
echo - GUIDE-DEFINITIF.md           ← Guide principal
echo - GUIDE-CATEGORIES.md          ← Guide des categories
echo - GUIDE-PERSISTANCE.md         ← Guide de persistance
echo - GUIDE-NETTOYAGE.md           ← Guide de nettoyage
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
