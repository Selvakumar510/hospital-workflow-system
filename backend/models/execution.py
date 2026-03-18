from pydantic import BaseModel

class ExecutionInput(BaseModel):
    patient_name: str
    department: str
    priority: str