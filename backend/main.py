from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

# Allow React frontend to call API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For production, set your frontend domain
    allow_methods=["*"],
    allow_headers=["*"]
)

# Load data
with open("data.json", "r") as f:
    data = json.load(f)

@app.get("/about")
async def get_about():
    return data["about"]

@app.get("/projects")
async def get_projects():
    return data["projects"]

@app.get("/skills")
async def get_skills():
    return data["skills"]

@app.get("/resume")
async def get_resume():
    return data["resume"]

@app.get("/contact")
async def get_contact():
    return data["contact"]
