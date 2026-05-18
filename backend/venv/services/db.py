import sqlite3
import json
import os

# Create the database file in the backend folder
DB_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "archimedes.db")

def init_db():
    """Creates the table with the new user_id column."""
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS scans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT,
            ticker TEXT,
            confidence_score REAL,
            full_data TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def save_scan(user_id: str, ticker: str, confidence_score: float, full_data: dict):
    """Saves a new scan tied to a specific user."""
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('INSERT INTO scans (user_id, ticker, confidence_score, full_data) VALUES (?, ?, ?, ?)', 
              (user_id, ticker, confidence_score, json.dumps(full_data)))
    conn.commit()
    conn.close()

def get_recent_scans(user_id: str, limit=5):
    """Fetches the latest scans ONLY for the logged-in user."""
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('SELECT full_data FROM scans WHERE user_id = ? ORDER BY timestamp DESC LIMIT ?', (user_id, limit))
    rows = c.fetchall()
    conn.close()
    return [json.loads(row[0]) for row in rows]