@echo off
title CYBER TECH - Ajouter a GitHub
color 0A
echo.
echo ========================================
echo    CYBER TECH - AJOUTER A GITHUB
echo ========================================
echo.

echo [1/6] Initialisation de Git...
git init
echo Git initialise.

echo.
echo [2/6] Configuration de Git (si necessaire)...
echo.
echo Configuration de l'utilisateur Git...
git config user.name "CYBER TECH Developer"
git config user.email "cybertech@example.com"
echo Configuration terminee.

echo.
echo [3/6] Creation du fichier .gitignore...
echo.
echo Creation du fichier .gitignore pour ignorer les fichiers inutiles...
(
echo # Dependencies
echo node_modules/
echo npm-debug.log*
echo yarn-debug.log*
echo yarn-error.log*
echo.
echo # Production builds
echo build/
echo dist/
echo.
echo # Environment variables
echo .env
echo .env.local
echo .env.development.local
echo .env.test.local
echo .env.production.local
echo.
echo # Logs
echo logs
echo *.log
echo.
echo # Runtime data
echo pids
echo *.pid
echo *.seed
echo *.pid.lock
echo.
echo # Coverage directory used by tools like istanbul
echo coverage/
echo.
echo # nyc test coverage
echo .nyc_output
echo.
echo # Dependency directories
echo node_modules/
echo jspm_packages/
echo.
echo # Optional npm cache directory
echo .npm
echo.
echo # Optional REPL history
echo .node_repl_history
echo.
echo # Output of 'npm pack'
echo *.tgz
echo.
echo # Yarn Integrity file
echo .yarn-integrity
echo.
echo # dotenv environment variables file
echo .env
echo.
echo # parcel-bundler cache (https://parceljs.org/)
echo .cache
echo .parcel-cache
echo.
echo # next.js build output
echo .next
echo.
echo # nuxt.js build output
echo .nuxt
echo.
echo # vuepress build output
echo .vuepress/dist
echo.
echo # Serverless directories
echo .serverless
echo.
echo # FuseBox cache
echo .fusebox/
echo.
echo # DynamoDB Local files
echo .dynamodb/
echo.
echo # TernJS port file
echo .tern-port
echo.
echo # Stores VSCode versions used for testing VSCode extensions
echo .vscode-test
echo.
echo # IDE files
echo .vscode/
echo .idea/
echo *.swp
echo *.swo
echo.
echo # OS generated files
echo .DS_Store
echo .DS_Store?
echo ._*
echo .Spotlight-V100
echo .Trashes
echo ehthumbs.db
echo Thumbs.db
echo.
echo # Temporary files
echo temp/
echo tmp/
echo.
echo # Database files
echo *.db
echo *.sqlite
echo.
echo # Backup files
echo *.bak
echo *.backup
echo.
echo # Data files (keep structure but ignore content)
echo backend/data/*.json
echo !backend/data/
echo !backend/data/.gitkeep
) > .gitignore
echo Fichier .gitignore cree.

echo.
echo [4/6] Ajout des fichiers au staging...
echo.
echo Ajout de tous les fichiers...
git add .
echo Fichiers ajoutes au staging.

echo.
echo [5/6] Creation du commit initial...
echo.
echo Creation du commit avec toutes les modifications...
git commit -m "feat: Complete High-Tech E-commerce with Product Categories

- Added 15 products across 6 categories (smartphones, laptops, audio, tablets, smartwatches, gaming)
- Implemented data persistence with JSON file storage
- Created category filtering and sorting functionality
- Added High-Tech theme with neon effects and animations
- Implemented CRUD operations for products
- Added admin dashboard with product management
- Created comprehensive startup and testing scripts
- Added contact and about pages
- Implemented responsive design with Tailwind CSS
- Added Framer Motion animations
- Created data persistence system
- Added product image management
- Implemented category and brand filtering
- Added sorting by price, name, and rating
- Created comprehensive documentation and guides

Features:
- 15 products with images and detailed specifications
- 6 product categories with filtering
- Data persistence between sessions
- High-Tech futuristic theme
- Admin product management
- Responsive design
- Animation effects
- Comprehensive documentation"
echo Commit cree.

echo.
echo [6/6] Instructions pour GitHub...
echo.
echo ========================================
echo    INSTRUCTIONS POUR GITHUB
echo ========================================
echo.
echo Pour ajouter a GitHub, suivez ces etapes:
echo.
echo 1. Allez sur https://github.com
echo 2. Cliquez sur "New repository"
echo 3. Nommez votre repository (ex: cyber-tech-ecommerce)
echo 4. Choisissez Public ou Private
echo 5. NE cochez PAS "Initialize with README"
echo 6. Cliquez sur "Create repository"
echo.
echo 7. Copiez les commandes affichees par GitHub
echo    (elles ressembleront a ceci:)
echo.
echo    git remote add origin https://github.com/VOTRE-USERNAME/VOTRE-REPO.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 8. Executez ces commandes dans ce terminal
echo.
echo ========================================
echo    REPOSITORY PRET POUR GITHUB !
echo ========================================
echo.
echo Votre projet est maintenant pret pour etre pousse vers GitHub.
echo.
echo Fichiers inclus:
echo ✅ Code source complet (frontend + backend)
echo ✅ 15 produits avec images
echo ✅ Systeme de persistance
echo ✅ Scripts de demarrage
echo ✅ Documentation complete
echo ✅ Guides de resolution
echo ✅ Configuration High-Tech
echo.
echo Appuyez sur une touche pour fermer...
pause > nul
