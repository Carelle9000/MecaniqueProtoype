@echo off
REM Script d'installation pour Windows
REM Lancer depuis la racine du projet

echo.
echo ================================================
echo  INSTALLATION - Pieces Mecaniques Cameroun
echo ================================================
echo.

echo [1/3] Installation des dependances...
call npm run install:all

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Echec lors de l'installation!
    pause
    exit /b 1
)

echo.
echo [2/3] Configuration des variables d'environnement...

if not exist "backend\.env" (
    copy backend\.env.example backend\.env
    echo   ✓ backend\.env cree
)

if not exist "frontend\.env" (
    copy frontend\.env.example frontend\.env
    echo   ✓ frontend\.env cree
)

echo.
echo [3/3] Initialisation de la base de donnees...
cd backend
call npm run seed
cd ..

echo.
echo ================================================
echo  ✓ INSTALLATION REUSSIE!
echo ================================================
echo.
echo Pour lancer l'application:
echo.
echo Terminal 1 (Backend):
echo   cd backend && npm run dev
echo.
echo Terminal 2 (Frontend):
echo   cd frontend && npm run dev
echo.
echo Puis ouvrir: http://localhost:5173
echo.
echo Admin: http://localhost:5173/admin
echo Email: admin@example.com
echo Mot de passe: admin123
echo.
pause
