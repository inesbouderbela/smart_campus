from flask import Flask, request, jsonify, Response
import requests
import grpc
import alerts_pb2
import alerts_pb2_grpc
from flask_cors import CORS
import logging

app = Flask(__name__)
CORS(app)

# Configuration du logging
logging.basicConfig(level=logging.DEBUG, format='%(asctime)s [%(levelname)s] %(message)s')

# --------------------------
# Configuration des URLs des services (Noms de services Docker)
# --------------------------
USERS_URL = "http://rest_users:5005/api/users"
LIBRARY_URL = "http://rest_library:5001"
# ... autres URLs de services (soap_exams, graphql_cafeteria, grpc_alerts)


# --------------------------
# REST Users Service (Inchangé)
# --------------------------
@app.route("/api/users", methods=["GET"])
@app.route("/api/users/<int:user_id>/reservations", methods=["GET"])
@app.route("/api/users/<path:subpath>", methods=["POST", "PUT", "DELETE"])
def users_proxy(subpath=None, user_id=None):
    # Logique pour construire l'URL et faire la requête... (inchangé)
    # Votre implémentation de proxy est ici.
    
    # --- Début de la logique de Proxy que vous avez fournie ---
    if user_id is not None:
        url = f"{USERS_URL}/{user_id}/reservations" if request.method == "GET" else f"{USERS_URL}/{user_id}/{subpath}"
    else:
        url = f"{USERS_URL}/{subpath}" if subpath else USERS_URL

    method = request.method
    try:
        if method == "GET":
            resp = requests.get(url, params=request.args)
        elif method == "POST":
            resp = requests.post(url, json=request.json)
        elif method == "PUT":
            resp = requests.put(url, json=request.json)
        elif method == "DELETE":
            resp = requests.delete(url)
        else:
            return jsonify({"error": "Method not allowed"}), 405
        
        # Retourner la réponse du service Users
        # Utiliser Response pour préserver les headers, status code, etc.
        excluded_headers = ['content-encoding', 'content-length', 'transfer-encoding', 'connection']
        headers = [(name, value) for name, value in resp.raw.headers.items() if name.lower() not in excluded_headers]
        
        return Response(resp.content, resp.status_code, headers)

    except requests.exceptions.ConnectionError as e:
        app.logger.error(f"Error connecting to rest_users: {e}")
        return jsonify({"success": False, "message": "Service Users non disponible (Connection Error)"}), 503
    except Exception as e:
        app.logger.error(f"Unknown error in users_proxy: {e}")
        return jsonify({"success": False, "message": "Internal Gateway Error"}), 500
    # --- Fin de la logique de Proxy que vous avez fournie ---


# --------------------------
# REST Library Service (NOUVEAU et CORRIGÉ)
# --------------------------
@app.route("/api/library", methods=["GET"])
@app.route("/api/library/<path:subpath>", methods=["GET", "POST"])
def library_proxy(subpath=None):
    if subpath:
        url = f"{LIBRARY_URL}/{subpath}"
    else:
        # Correspond à l'appel initial /api/library (qui appelle /books sur le service)
        url = f"{LIBRARY_URL}/books"

    logging.debug(f"Proxying request to Library: {request.method} {url}")
    
    method = request.method
    try:
        if method == "GET":
            resp = requests.get(url, params=request.args)
        elif method == "POST":
            resp = requests.post(url, json=request.json)
        else:
            return jsonify({"error": "Method not allowed"}), 405

        # Retourner la réponse du service Library, y compris les codes d'erreur 4xx/5xx du service
        excluded_headers = ['content-encoding', 'content-length', 'transfer-encoding', 'connection']
        headers = [(name, value) for name, value in resp.raw.headers.items() if name.lower() not in excluded_headers]
        
        return Response(resp.content, resp.status_code, headers)

    except requests.exceptions.ConnectionError as e:
        # Capture l'erreur de connexion DNS/Réseau Docker ici
        app.logger.error(f"CONNECTION ERROR: Failed to reach rest_library at {LIBRARY_URL}. Details: {e}")
        # Retourne un JSON d'erreur 503 pour que le frontend puisse faire .json() sans erreur SyntaxError
        return jsonify({
            "success": False, 
            "message": "Service Library (rest_library:5001) est inaccessible. Vérifiez Docker Compose DNS/état du conteneur.",
            "details": str(e)
        }), 503 # Service Unavailable

    except Exception as e:
        app.logger.error(f"Unknown error in library_proxy: {e}")
        return jsonify({"success": False, "message": "Internal Gateway Error"}), 500

# --------------------------
# Main
# --------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)