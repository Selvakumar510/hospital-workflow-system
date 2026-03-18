from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import routers
from routes.execution_routes import router as execution_router
from routes.auth_routes import router as auth_router

app = FastAPI()

# ✅ Enable CORS (for React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Include routes
app.include_router(auth_router)        # LOGIN ROUTE
app.include_router(execution_router)   # WORKFLOW ROUTE

# ✅ Home route
@app.get("/")
def home():
    return {"message": "Hospital Workflow System Running"}