import httpx

async def fetch_token_metrics(ticker: str) -> dict:
    """
    Universal fetcher. Attempts to find the coin ID and return live metrics.
    """
    ticker_clean = ticker.strip().upper()
    
    # 1. We try to guess the ID or use common mappings
    # For a pro-build, you'd fetch the /coins/list once and cache it.
    # For now, we use a 'Smart Search' approach.
    async with httpx.AsyncClient() as client:
        try:
            # Step A: Search for the coin ID using the ticker
            search_url = f"https://api.coingecko.com/api/v3/search?query={ticker_clean}"
            search_res = await client.get(search_url)
            search_data = search_res.json()
            
            if not search_data['coins']:
                return {"status": "error", "message": f"Ticker {ticker_clean} not found."}
            
            # Grab the ID of the first result (usually the most popular one)
            coin_id = search_data['coins'][0]['id']
            
            # Step B: Get the real price data for that ID
            price_url = f"https://api.coingecko.com/api/v3/simple/price?ids={coin_id}&vs_currencies=usd&include_24hr_vol=true&include_24hr_change=true"
            price_res = await client.get(price_url)
            price_data = price_res.json()
            
            if coin_id in price_data:
                return {
                    "status": "success",
                    "id": coin_id,
                    "price_usd": price_data[coin_id].get("usd", 0.0),
                    "volume_24h_usd": price_data[coin_id].get("usd_24h_vol", 0.0),
                    "price_change_24h": price_data[coin_id].get("usd_24h_change", 0.0)
                }
            return {"status": "error", "message": "Data unavailable."}
            
        except Exception as e:
            return {"status": "error", "message": str(e)}