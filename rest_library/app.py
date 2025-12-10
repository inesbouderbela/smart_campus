from flask import Flask, jsonify, request
import mysql.connector
from mysql.connector import Error

app = Flask(__name__)

DB_CONFIG = {
    'host': 'host.docker.internal',  # Docker + XAMPP
    'user': 'root',
    'password': '',
    'database': 'smartcampus'
}

def get_db_connection():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        return conn
    except Error as e:
        print("DB connection error:", e)
        return None

# GET /books
@app.route("/books", methods=["GET"])
def get_books():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM Book")
    books = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(books)

# POST /books/<id>/reserve (pour PDF)
@app.route("/books/<int:book_id>/reserve", methods=["POST"])
def reserve_book(book_id):
    data = request.json
    user_id = data.get("user_id")
    if not user_id:
        return jsonify({"error": "User ID required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    # Vérifier type et disponibilité
    cursor.execute("SELECT type FROM Book WHERE id=%s", (book_id,))
    book = cursor.fetchone()
    if not book:
        return jsonify({"error": "Book not found"}), 404

    if book[0] == "physique":
        # Ajouter à la waitlist
        cursor.execute(
            "INSERT INTO WaitList (user_id, book_id) VALUES (%s, %s)",
            (user_id, book_id)
        )
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"message": "Added to waitlist"}), 201
    else:
        # Réserver directement (PDF)
        cursor.execute(
            "INSERT INTO Reservation (user_id, book_id, status) VALUES (%s, %s, %s)",
            (user_id, book_id, 'approved')
        )
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"message": "Book reserved"}), 201

@app.route("/books/waitlist", methods=["GET"])
def get_waitlist():
    conn = get_db_connection()
    if not conn:
        return jsonify({"error": "Database connection error"}), 500

    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("""
            SELECT w.id, w.user_id, w.book_id, b.title, w.date_added, w.status
            FROM WaitList w
            JOIN Book b ON w.book_id = b.id
        """)
        waitlist = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify(waitlist) # <--- Ajout de la réponse JSON ici
    except Error as e:
        print("MySQL query error:", e)
        return jsonify({"error": "Database query error"}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
