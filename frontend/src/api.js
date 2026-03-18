import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const executeWorkflow = async (data) => {
  return await axios.post(`${BASE_URL}/execute`, data);
};