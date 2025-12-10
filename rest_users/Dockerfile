# Utiliser une image Python officielle
FROM python:3.10-slim

# Définir le répertoire de travail dans le conteneur
WORKDIR /app

# Copier le fichier requirements.txt
COPY  app.py users.json /app/

# Installer les dépendances
RUN pip install flask flask-cors mysql-connector-python


# Copier le code du service dans le conteneur
COPY . .

# Exposer le port du microservice (change selon ton app)
EXPOSE 5005

# Lancer l'application Flask
CMD ["python", "app.py"]
