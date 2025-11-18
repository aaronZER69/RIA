#!/bin/bash

# Script pour régénérer l'image PNG à partir du fichier PlantUML

# Vérifie si Docker est installé
if ! command -v docker &> /dev/null; then
  echo "Docker n'est pas installé. Veuillez l'installer pour utiliser ce script."
  exit 1
fi

# Chemin du fichier PlantUML
PUML_FILE="usecase.puml"
PNG_FILE="usecase.png"

# Vérifie si le fichier PlantUML existe
if [ ! -f "$PUML_FILE" ]; then
  echo "Fichier $PUML_FILE introuvable. Assurez-vous qu'il est dans le répertoire courant."
  exit 1
fi

# Génère le fichier PNG
echo "Génération de $PNG_FILE à partir de $PUML_FILE..."
docker run --rm -v "$PWD":/workspace -w /workspace plantuml/plantuml -tpng "$PUML_FILE"

if [ $? -eq 0 ]; then
  echo "Génération réussie : $PNG_FILE"
else
  echo "Échec de la génération. Vérifiez les erreurs dans le fichier PlantUML."
  exit 1
fi