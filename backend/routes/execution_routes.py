from fastapi import APIRouter
from models.execution import ExecutionInput
from engine.rule_engine import evaluate_rules

router = APIRouter()

@router.post("/execute")
def execute_workflow(input_data: ExecutionInput):
    result, logs = evaluate_rules(input_data.dict())

    return {
        "status": "completed",
        "result": result,
        "logs": logs
    }