from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import requests
import random
from datetime import datetime

# ==========================================
# 🛑 ENTER YOUR COINMARKETCAP API KEY HERE
# ==========================================
CMC_API_KEY = "457722b23d55460e997737ab558bf251"

# Initialize FastAPI
app = FastAPI(title="Archimedes AI Node")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- DATABASE SETUP ---
def init_db():
    conn = sqlite3.connect('archimedes_memory.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS intelligence_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            ticker TEXT NOT NULL,
            price REAL,
            change_24h REAL,
            volume_24h TEXT,
            confidence_score REAL,
            social_score REAL,
            estimated_breakout_hrs INTEGER,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# --- DATA MODELS ---
class ScanRequest(BaseModel):
    ticker: str = ""
    query: str = ""       # Added to accept natural language sentences
    target_asset: str = ""
    user_id: str

# --- THE INTENT ENGINE (NLP ROUTER) ---
def parse_intent_and_route(query: str):
    """
    Acts as a lightweight LLM router. Maps English phrases to crypto sectors.
    """
    original_query = query 
    query_lower = query.lower()
    
    # 🚀 EXPANDED SECTOR NARRATIVES
    sectors = {
        "l1": ["ETH", "SOL", "AVAX", "SUI", "APT"],
        "layer 1": ["ETH", "SOL", "AVAX", "SUI", "APT"],
        "meme": ["DOGE", "PEPE", "SHIB", "WIF", "BONK"],
        "ai": ["FET", "RNDR", "AGIX", "TAO", "NEAR"],
        "defi": ["UNI", "AAVE", "MKR", "LINK", "CRV"],
        "rwa": ["ONDO", "PENDLE", "SNX", "POLYX", "TRU"],
        "real world assets": ["ONDO", "PENDLE", "SNX", "POLYX", "TRU"],
        "gaming": ["IMX", "GALA", "RON", "BEAM", "PIXEL"],
        "gamefi": ["IMX", "GALA", "RON", "BEAM", "PIXEL"],
        "depin": ["FIL", "RNDR", "HNT", "AR", "AKT"]
    }
    
    for key, tokens in sectors.items():
        if key in query_lower:
            return tokens, f"Detected intent for '{key.upper()}' sector. Scanning liquidity across {len(tokens)} assets..."
            
    # Fallback: Extract words that look like tickers (e.g., "$SOL" or "TAO")
    import re
    clean_query = re.sub(r'[^\w\s$]', '', original_query) 
    words = clean_query.split()
    
    stop_words = {"IS", "OR", "IT", "IN", "ON", "AT", "TO", "DO", "BE", "AS", "IF", "AN", "OF", "THE", "ARE", "FOR", "ME", "A", "JUST", "GIVE", "OVERVIEW"}
    
    possible_tickers = []
    for w in words:
        clean_word = w.replace("$", "").upper()
        
        if 2 <= len(clean_word) <= 5 and clean_word.isalpha() and clean_word not in stop_words:
            if w.startswith("$") or w.isupper():
                possible_tickers.append(clean_word)
    
    if possible_tickers:
        return possible_tickers, "Extracted targeted assets. Initializing targeted convergence scan..."
        
    return ["BTC", "ETH", "SOL"], "Global scan initiated. Analyzing top market cap leaders..."

# --- API ENDPOINTS ---

@app.post("/api/v1/detect")
async def run_detection(request: ScanRequest):
    if not request.ticker and not request.query:
        raise HTTPException(status_code=400, detail="Provide a ticker or a natural language query.")

    if CMC_API_KEY == "YOUR_COINMARKETCAP_API_KEY":
        raise HTTPException(status_code=500, detail="CoinMarketCap API Key is missing in backend.")

    target_tickers = []
    agent_reasoning = ""

    # 1. PARSE INTENT
    if request.query and len(request.query.split()) > 1:
        target_tickers, agent_reasoning = parse_intent_and_route(request.query)
    else:
        # If it's a single word/ticker from the auto-scanner
        target_tickers = [(request.ticker or request.query).upper()]
        agent_reasoning = f"Direct ticker query recognized. Locking on to {target_tickers[0]}..."

    # 2. BULK FETCH FROM COINMARKETCAP
    symbol_string = ",".join(target_tickers[:5]) # CMC allows querying multiple symbols comma-separated
    url = "https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest"
    parameters = { 'symbol': symbol_string }
    headers = {
        'Accepts': 'application/json',
        'X-CMC_PRO_API_KEY': CMC_API_KEY,
    }

    try:
        response = requests.get(url, headers=headers, params=parameters, timeout=5)
        data = response.json()
        
        if response.status_code != 200:
            raise ValueError(f"CMC Error: {data['status']['error_message']}")
            
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Could not fetch data from CMC. Error: {str(e)}")

    best_result = None
    highest_confidence = 0

    # 3. ANALYZE AND FIND THE HIGHEST MOMENTUM ASSET
    for ticker in target_tickers[:5]:
        if ticker not in data.get('data', {}):
            continue # Skip if CMC doesn't track it
            
        coin_info = data['data'][ticker]
        usd_quote = coin_info['quote']['USD']
        
        real_price = float(usd_quote['price'])
        # CMC returns percentages as actual numbers (e.g., 4.5 for 4.5%), unlike MEXC
        real_change = float(usd_quote['percent_change_24h']) 
        real_volume = float(usd_quote['volume_24h']) / 1000000 
        
        # Convergence Logic
        is_bullish = real_change > 0
        momentum_multiplier = min(abs(real_change) / 5, 2.0)
        volume_multiplier = min(real_volume / 100, 1.5)
        
        calculated_confidence = min(60.0 + (15 * momentum_multiplier) + (10 * volume_multiplier), 99.9)
        
        # If this is the best coin we've seen so far in this batch, save it
        if calculated_confidence > highest_confidence:
            highest_confidence = calculated_confidence
            social_score = min(50.0 + (real_change * 2), 98.0) if is_bullish else max(50.0 + (real_change * 2), 12.0)
            
            best_result = {
                "ticker": ticker,
                "price": round(real_price, 4),
                "change_24h": round(real_change, 2),
                "volume_24h": f"${round(real_volume, 1)}M",
                "confidence_score": round(calculated_confidence, 1),
                "social_score": round(social_score, 1),
                "estimated_breakout_hrs": max(int(24 - abs(real_change)), 1),
                "sentiment_status": "Accumulation" if is_bullish else "Distribution",
                "agent_reasoning": agent_reasoning
            }

    if not best_result:
        raise HTTPException(status_code=404, detail="Convergence failed. Assets not found on CoinMarketCap.")

    # 4. SAVE TO DATABASE
    conn = sqlite3.connect('archimedes_memory.db')
    c = conn.cursor()
    c.execute('''
        INSERT INTO intelligence_logs 
        (user_id, ticker, price, change_24h, volume_24h, confidence_score, social_score, estimated_breakout_hrs)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        request.user_id, best_result['ticker'], best_result['price'], 
        best_result['change_24h'], best_result['volume_24h'], best_result['confidence_score'], 
        best_result['social_score'], best_result['estimated_breakout_hrs']
    ))
    conn.commit()
    conn.close()

    return best_result

@app.get("/api/v1/history")
async def get_history(user_id: str):
    if not user_id:
        raise HTTPException(status_code=400, detail="Wallet address required")

    conn = sqlite3.connect('archimedes_memory.db')
    conn.row_factory = sqlite3.Row
    c = conn.cursor()
    
    c.execute('''
        SELECT ticker, price, change_24h, volume_24h, confidence_score, social_score, estimated_breakout_hrs, timestamp 
        FROM intelligence_logs 
        WHERE user_id = ? 
        ORDER BY timestamp DESC 
        LIMIT 10
    ''', (user_id,))
    
    rows = c.fetchall()
    conn.close()
    return [dict(row) for row in rows]