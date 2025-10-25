@echo off
title CYBER TECH - Push vers GitHub
color 0B
echo.
echo ========================================
echo    CYBER TECH - PUSH VERS GITHUB
echo ========================================
echo.

echo [1/4] Verification du repository Git...
if not exist ".git" (
    echo ❌ Repository Git non initialise
    echo.
    echo Utilisez d'abord AJOUTER-GITHUB.bat
    echo.
    pause
    exit
)
echo ✅ Repository Git trouve

echo.
echo [2/4] Verification des modifications...
git status
echo.

echo [3/4] Ajout des modifications...
echo.
echo Ajout de tous les fichiers modifies...
git add .
echo Fichiers ajoutes.

echo.
echo Creation du commit...
git commit -m "feat: Update High-Tech E-commerce Project

- Fixed product display issues
- Added comprehensive troubleshooting scripts
- Improved data persistence system
- Enhanced admin product management
- Added product filtering and sorting
- Created cleanup and organization scripts
- Added comprehensive documentation
- Implemented High-Tech theme improvements
- Added contact and about pages
- Enhanced responsive design
- Added Framer Motion animations
- Improved error handling and debugging

New Features:
- Product display fixes
- API testing scripts
- Data persistence verification
- Comprehensive troubleshooting guides
- Project cleanup and organization
- Enhanced documentation
- Improved startup scripts
- Better error handling"
echo Commit cree.

echo.
echo [4/4] Push vers GitHub...
echo.
echo Pushing vers le repository distant...
git push origin main
if %errorlevel% equ 0 (
    echo ✅ Push reussi !
    echo.
    echo ========================================
    echo    PUSH VERS GITHUB REUSSI !
    echo ========================================
    echo.
    echo Votre projet a ete pousse vers GitHub avec succes !
    echo.
    echo Contenu pousse:
    echo ✅ Code source complet
    echo ✅ 15 produits avec categories
    echo ✅ Systeme de persistance
    echo ✅ Scripts de demarrage
    echo ✅ Documentation complete
    echo ✅ Guides de resolution
    echo ✅ Configuration High-Tech
    echo.
    echo Votre repository GitHub est maintenant a jour !
) else (
    echo ❌ Erreur lors du push
    echo.
    echo Solutions possibles:
    echo 1. Verifiez votre connexion Internet
    echo 2. Verifiez vos credentials GitHub
    echo 3. Verifiez que le repository distant existe
    echo 4. Essayez: git push -u origin main
)

echo.
echo Appuyez sur une touche pour fermer...
pause > nul
