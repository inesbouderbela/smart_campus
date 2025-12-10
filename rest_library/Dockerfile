# Utiliser Python 3.11 slim
FROM python:3.11-slim

WORKDIR /app

# Copier les fichiers
COPY app.py books.json /app/

# Installer Flask
RUN pip install Flask

# Exposer le port 5001
EXPOSE 5001

# Lancer le service
CMD ["python", "app.py"]
