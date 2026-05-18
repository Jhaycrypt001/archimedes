def calculate_confidence_score(market_data: dict, sentiment_data: dict) -> dict:
    """
    The core Archimedes algorithm. 
    Weighs price momentum, volume, and NLP sentiment to generate a 0-100 score.
    """
    # Start at a neutral baseline
    base_score = 50.0
    
    # --- 1. Price Momentum Logic (Max +/- 25 points) ---
    # We look at the 24h % change. A 10% move is a massive signal.
    price_change = market_data.get("price_change_24h", 0.0)
    momentum_impact = max(-25.0, min(25.0, price_change * 2.5)) 
    
    # --- 2. Social Sentiment Logic (Max +/- 25 points) ---
    # Social score comes in as 0-100. We scale it to determine how far from neutral (50) it is.
    social_score = sentiment_data.get("sentiment_score", 50.0)
    sentiment_impact = (social_score - 50.0) * 0.5
    
    # --- 3. Convergence Calculation ---
    raw_score = base_score + momentum_impact + sentiment_impact
    
    # Clamp the final score strictly between 0 and 100
    final_score = max(0.0, min(100.0, raw_score))
    
    # Calculate an estimated breakout timeline based on how aggressive the score is
    if final_score > 85:
        breakout_hrs = 12
    elif final_score > 70:
        breakout_hrs = 24
    elif final_score < 30:
        breakout_hrs = 0 # It's dumping, no breakout expected
    else:
        breakout_hrs = 48
        
    return {
        "score": round(final_score, 2),
        "breakout_hrs": breakout_hrs
    }