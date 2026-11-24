#!/bin/bash

set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

REPO_URL="https://github.com/khalidPro2025/Khalid-Yahouza-Consulting.git"

echo "=========================================="
echo "   KHALID YAHOUZA CONSULTING"
echo "   Publication sur GitHub"
echo "=========================================="

# Vérifier Git
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo "Erreur : ce dossier n'est pas un dépôt Git."
    exit 1
fi

# Vérifier la branche
BRANCH=$(git branch --show-current)

if [ "$BRANCH" != "main" ]; then
    echo "Erreur : branche actuelle : $BRANCH"
    echo "Ce script publie uniquement la branche main."
    exit 1
fi

# Configurer l'adresse officielle du dépôt
git remote set-url origin "$REPO_URL"

echo ""
echo "Dépôt distant :"
git remote -v

echo ""
echo "État des fichiers :"
git status --short

# Demander confirmation
read -r -p "Continuer la publication ? (o/n) : " CONFIRM

if [[ "$CONFIRM" != "o" && "$CONFIRM" != "O" ]]; then
    echo "Publication annulée."
    exit 0
fi

# Ajouter les modifications
git add -A

# Vérifier s'il y a des modifications à valider
if git diff --cached --quiet; then
    echo "Aucune nouvelle modification à publier."
else
    read -r -p "Message du commit : " MESSAGE

    if [ -z "$MESSAGE" ]; then
        MESSAGE="Update KHALID YAHOUZA CONSULTING"
    fi

    git commit -m "$MESSAGE"
fi

# Publier sur GitHub
echo ""
echo "Publication sur GitHub..."

git push -u origin main

echo ""
echo "=========================================="
echo "Publication terminée avec succès !"
echo "=========================================="
echo "Dépôt : $REPO_URL"
