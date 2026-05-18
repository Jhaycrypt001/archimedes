import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio

from services.market_data import fetch_token_metrics
from services.sentiment import analyze_social_sentiment
from services.convergence import calculate_confidence_score
from services.db import init_db, save_scan, get_recent_scans

app = FastAPI(title="ARCHIMEDES Engine", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()

# NEW: We tell the engine to expect a user_id
class AgentRequest(BaseModel):
    ticker: str
    target_asset: str
    user_id: str

@app.get("/")
async def health_check():
    return {"status": "Online", "engine": "Archimedes Alpha Pipeline Active"}

# NEW: Require user_id in the URL to fetch history
@app.get("/api/v1/history")
async def get_history(user_id: str):
    return get_recent_scans(user_id)

@app.post("/api/v1/detect")
async def run_convergence_scan(request: AgentRequest):
    ticker = request.ticker.upper()
    market_task = fetch_token_metrics(ticker)
    sentiment_task = analyze_social_sentiment(ticker)
    market_data, sentiment_data = await asyncio.gather(market_task, sentiment_task)
    
    if market_data.get("status") == "error":
        raise HTTPException(status_code=404, detail=market_data.get("message"))

    convergence_result = calculate_confidence_score(market_data, sentiment_data)

    final_data = {
        "ticker": ticker,
        "price": market_data["price_usd"],
        "volume_24h": market_data["volume_24h_usd"],
        "change_24h": market_data["price_change_24h"],
        "social_score": sentiment_data["sentiment_score"],
        "sentiment_status": sentiment_data["sentiment_status"],
        "confidence_score": convergence_result["score"],
        "estimated_breakout_hrs": convergence_result["breakout_hrs"]
    }

    # NEW: Save the scan to this specific user's database row
    save_scan(request.user_id, ticker, final_data["confidence_score"], final_data)

    return final_data

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)