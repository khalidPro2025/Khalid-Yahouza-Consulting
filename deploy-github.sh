

```bash
#!/bin/bash
# ============================================================
# Script de déploiement automatique GitHub + SSH
# Projet  : KHALID YAHOUZA CONSULTING
# Auteur  : Khalid Pro
# GitHub  : khalidPro2025
# ============================================================

set -e

# === Variables ===
GIT_USER="khalidPro2025"
REPO_NAME="Khalid-Yahouza-Consulting"
SSH_KEY_PATH="$HOME/.ssh/id_ed25519_orognis"
SSH_PUB_KEY="$HOME/.ssh/id_ed25519_orognis.pub"
SSH_EMAIL="khalid929394@gmail.com"
REMOTE_URL="git@github.com:${GIT_USER}/${REPO_NAME}.git"
BRANCH="main"

echo ""
echo "[INIT] Déploiement de $REPO_NAME vers GitHub..."
echo "============================================================"

# === Étape 1 : Génération de clé SSH si absente ===
mkdir -p "$HOME/.ssh"
chmod 700 "$HOME/.ssh"

if [ ! -f "$SSH_KEY_PATH" ]; then
    echo "[SSH] Création d'une nouvelle clé SSH..."
    ssh-keygen -t ed25519 -C "$SSH_EMAIL" -f "$SSH_KEY_PATH" -N ""
else
    echo "[SSH] Clé SSH existante détectée."
fi

# === Étape 2 : Démarrage de l'agent SSH ===
echo "[SSH] Chargement de la clé..."
eval "$(ssh-agent -s)" >/dev/null
ssh-add "$SSH_KEY_PATH"

# === Étape 3 : Test de connexion GitHub ===
echo "[TEST] Vérification de la connexion SSH..."

if ssh -T -o StrictHostKeyChecking=accept-new git@github.com 2>&1 | grep -q "successfully authenticated"; then
    echo "[SSH] Authentification GitHub réussie."
else
    echo "[SSH] Authentification non confirmée."
    echo "Ajoute cette clé publique dans GitHub :"
    echo "https://github.com/settings/keys"
    cat "$SSH_PUB_KEY"
    exit 1
fi

# === Étape 4 : Initialisation Git ===
if [ ! -d ".git" ]; then
    echo "[GIT] Initialisation du dépôt..."
    git init
    git branch -M "$BRANCH"
fi

# === Étape 5 : Configuration du remote ===
echo "[GIT] Configuration du dépôt distant..."

if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "$REMOTE_URL"
else
    git remote add origin "$REMOTE_URL"
fi

# === Étape 6 : Ajout et commit ===
echo "[GIT] Ajout des fichiers..."
git add .

if git diff --cached --quiet; then
    echo "[GIT] Aucun changement à commit."
else
    COMMIT_MSG="Deploy KHALID YAHOUZA CONSULTING - $(date '+%Y-%m-%d %H:%M:%S')"
    git commit -m "$COMMIT_MSG"
fi

# === Étape 7 : Push GitHub ===
echo "[GIT] Push vers GitHub..."
git push -u origin "$BRANCH"

echo ""
echo "============================================================"
echo "Déploiement terminé avec succès !"
echo "Projet : $REPO_NAME"
echo "GitHub : https://github.com/${GIT_USER}/${REPO_NAME}"
echo "Branche : $BRANCH"
echo "Date : $(date)"
echo "============================================================"
```
