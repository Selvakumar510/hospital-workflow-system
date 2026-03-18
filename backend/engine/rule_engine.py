def evaluate_rules(data):
    logs = []

    # Rule 1: High priority → Immediate slot
    if data["priority"] == "High":
        logs.append("High priority → Immediate Appointment")
        return "Immediate Slot", logs

    # Rule 2: Cardiology → Specialist
    if data["department"] == "Cardiology":
        logs.append("Cardiology → Specialist Assigned")
        return "Cardiologist Assigned", logs

    # Default
    logs.append("Default → General Doctor")
    return "General Doctor Assigned", logs