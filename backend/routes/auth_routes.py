from fastapi import APIRouter, HTTPException
from models.user import User
from database.db import users_db

router = APIRouter()

@router.post("/login")
def login(user: User):
    if user.email in users_db and users_db[user.email] == user.password:
        return {"message": "Login successful"}
    else:
        raise HTTPException(status_code=401, detail="Invalid credentials")