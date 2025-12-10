from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
import logging

# --------------------------
# Setup Flask et Logging
# --------------------------
app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.DEBUG, format='%(asctime)s [%(levelname)s] %(message)s')

# --------------------------
# Config MySQL
# --------------------------
DB_CONFIG = {
    'host': 'host.docker.internal',        # 'localhost' si tu n'es pas dans Docker
    'user': 'root',         # ton user MySQL
    'password': '',  # ton mot de passe MySQL
    'database': 'smartcampus'
}

# --------------------------
# Fonction connexion DB
# --------------------------
def get_db_connection():
    try:
        logging.debug(f"Trying to connect to MySQL with config: {DB_CONFIG}")
        conn = mysql.connector.connect(**DB_CONFIG)
        logging.debug("Database connection successful")
        return conn
    except mysql.connector.Error as err:
        logging.error(f"Database connection error: {err}")
        return None

# --------------------------
# Login
# --------------------------
@app.route("/api/users/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    logging.debug(f"Login attempt: email={email}, password={password}")

    conn = get_db_connection()
    if not conn:
        logging.error("Failed to connect to the database")
        return jsonify({"success": False, "message": "Database connection error"}), 500

    try:
        cursor = conn.cursor(dictionary=True)
        query = "SELECT * FROM Users WHERE email=%s AND password=%s"
        logging.debug(f"Executing query: {query} with ({email}, {password})")
        cursor.execute(query, (email, password))
        user = cursor.fetchone()
        logging.debug(f"Query result: {user}")
    except mysql.connector.Error as e:
        logging.error(f"MySQL query error: {e}")
        return jsonify({"success": False, "message": "Database query error"}), 500
    finally:
        if cursor:
            cursor.close()
        conn.close()

    if user:
        user.pop("password", None)
        return jsonify({"success": True, "user": user})
    else:
        logging.info("Invalid login credentials")
        return jsonify({"success": False, "message": "Invalid credentials"}), 401

# --------------------------
# Récupérer tous les users
# --------------------------
@app.route("/api/users", methods=["GET"])
def get_users():
    conn = get_db_connection()
    if not conn:
        return jsonify({"success": False, "message": "Database connection error"}), 500

    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, name, email, role, class_name, created_at FROM Users")
        users = cursor.fetchall()
    except mysql.connector.Error as e:
        logging.error(f"MySQL query error: {e}")
        return jsonify({"success": False, "message": "Database query error"}), 500
    finally:
        if cursor:
            cursor.close()
        conn.close()

    return jsonify(users)

if __name__ == "__main__":
    logging.info("Starting Users service on port 5005")
    app.run(host="0.0.0.0", port=5005, debug=True)
