from pydantic import BaseModel

from typing import Optional

class TaskBase(BaseModel):
    title: str
    description: str
    status: Optional[str] = "Pending"
    priority: Optional[str] = "Medium"

class TaskCreate(TaskBase):
    pass

class Task(TaskBase):
    id: int

    class Config:
        orm_mode = True
