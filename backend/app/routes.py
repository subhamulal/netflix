from fastapi import APIRouter, HTTPException
from app.recommender import recommend_movies

router = APIRouter()

@router.get("/")
def home():
    return {"message": "Recommendation routes working"}

@router.get("/recommend/{movie_name}")
def recommend(movie_name: str):
    try:
        recommendations = recommend_movies(movie_name)
        return {"recommendations": recommendations}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))