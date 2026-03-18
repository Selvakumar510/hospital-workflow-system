from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.execution_routes import router as execution_router

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(execution_router)

@app.get("/")
def home():
    return {"message": "Hospital Workflow System Running"}