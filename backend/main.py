from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
try:
    from .engine import search_profiles
    from .mock_data import MOCK_PROFILES
except ImportError:
    from engine import search_profiles
    from mock_data import MOCK_PROFILES

app = FastAPI(title="CrossSocial Finder API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SearchQuery(BaseModel):
    name: str
    platform: str
    username: Optional[str] = None

class ProfileResult(BaseModel):
    id: int
    name: str
    username: str
    platform: str
    bio: str
    image_url: str
    confidence_score: float
    links: List[str]

@app.post("/search", response_model=List[ProfileResult])
async def search(query: SearchQuery):
    try:
        results = search_profiles(query.name, query.platform)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/profiles/{profile_id}")
async def get_profile(profile_id: int):
    profile = next((p for p in MOCK_PROFILES if p["id"] == profile_id), None)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@app.get("/health")
async def health():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
