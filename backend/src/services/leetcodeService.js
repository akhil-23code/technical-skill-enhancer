const axios = require('axios');

// Ensure this matches your Python Service port (default is 8000)
const PYTHON_SERVICE_URL = 'http://127.0.0.1:8000';

// --- 1. Fetch Single Problem ---
const getProblemData = async (titleSlug) => {
  try {
    // Note: Ensure your Python route is exactly /get-problem/ or /problem/
    const response = await axios.get(`${PYTHON_SERVICE_URL}/get-problem/${titleSlug}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching from Python service for ${titleSlug}:`, error.message);
    return null;
  }
};

// --- 2. Fetch All Problems ---
const getAllProblems = async () => {
  try {
    // We request a limit of 50 to get a good variety of topics
    const response = await axios.get(`${PYTHON_SERVICE_URL}/problems?limit=50`);
    return response.data;
  } catch (error) {
    console.error("Service Error: Could not fetch problem list from Python LC Server", error.message);
    return [];
  }
};

// Export both functions cleanly
module.exports = { 
  getProblemData, 
  getAllProblems 
};