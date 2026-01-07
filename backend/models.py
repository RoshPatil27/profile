from pydantic import BaseModel
from typing import List, Dict

class Project(BaseModel):
    title: str
    tech: str
    description: str

class Experience(BaseModel):
    role: str
    company: str
    period: str
    details: List[str]

class Education(BaseModel):
    degree: str
    institution: str
    year: int

class Resume(BaseModel):
    experience: List[Experience]
    education: List[Education]

class Contact(BaseModel):
    email: str
    phone: str

class About(BaseModel):
    name: str
    title: str
    bio: str
    tech: List[str]

class Skills(BaseModel):
    frontend: List[str]
    backend: List[str]
