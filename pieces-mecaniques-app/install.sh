#!/bin/bash

# Script d'installation pour macOS/Linux
# Lancer depuis la racine du projet: bash install.sh

set -e

echo ""
echo "================================================"
echo "  INSTALLATION - Pieces Mecaniques Cameroun"
echo "================================================"
echo ""

echo "[1/3] Installation des dependances..."
npm run install:all

echo ""
echo "[2/3] Configuration des variables d'environnement..."

if [ ! -f "backend/.env" ]; then
    cp backend/.env.example backend/.env
    echo "   ✓ backend/.env cree"
fi

if [ ! -f "frontend/.env" ]; then
    cp frontend/.env.example frontend/.env
    echo "   ✓ frontend/.env cree"
fi

echo ""
echo "[3/3] Initialisation de la base de donnees..."
cd backend
npm run seed
cd ..

echo ""
echo "================================================"
echo "  ✓ INSTALLATION REUSSIE!"
echo "================================================"
echo ""
echo "Pour lancer l'application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend && npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend && npm run dev"
echo ""
echo "Puis ouvrir: http://localhost:5173"
echo ""
echo "Admin: http://localhost:5173/admin"
echo "Email: admin@example.com"
echo "Mot de passe: admin123"
echo ""
