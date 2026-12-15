from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.core.db import get_db
router = APIRouter()

@router.get("/health")
def home():
    return {"message": "Cravely API is running"}

@router.get("/db-connection")
def test_database(db: Session = Depends(get_db)):
    result = db.execute(text("SELECT 1"))
    return {"database": "Connected", "result": result.scalar()}