import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export const executeWorkflow = (data) => {
  return apiClient.post("/execute", data);
};

export const getExecutionLogs = (executionId) => {
  return apiClient.get(`/executions/${executionId}`);
};

export const getAllRules = () => {
  return apiClient.get("/rules");
};

export const createRule = (rule) => {
  return apiClient.post("/rules", rule);
};

export const getAllSteps = () => {
  return apiClient.get("/steps");
};

export const createStep = (step) => {
  return apiClient.post("/steps", step);
};

export default apiClient;
