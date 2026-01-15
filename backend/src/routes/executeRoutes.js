const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService'); 

// POST /api/execute
router.post('/', async (req, res) => {
  const { code, language, problemId } = req.body;

  // Basic Validation
  if (!code) {
    return res.json({ status: "Runtime Error", error: "No code provided" });
  }

  const startTime = process.hrtime();

  try {
    // 1. Send Code to Gemini (The Virtual Judge)
    // It will check syntax, logic, and "mentally" run test cases.
    const verdict = await aiService.validateCodeWithAI(code, language, problemId);
    
    const diff = process.hrtime(startTime);
    // Convert [seconds, nanoseconds] to milliseconds
    const timeInMs = (diff[0] * 1000 + diff[1] / 1e6).toFixed(0); 
    // Convert to readable string (e.g., "1.24s")
    const realDuration = `${(timeInMs / 1000).toFixed(2)}s`;

    let displayResult = verdict.result;
    if (typeof displayResult === 'object') {
      displayResult = JSON.stringify(displayResult); 
    }

    // 2. Return the verdict to the Frontend
    res.json({
      status: verdict.status,       // e.g., "Accepted", "Wrong Answer"
      result: verdict.result,       // e.g., "[0, 1]" or error details
      error: verdict.status !== "Accepted" ? verdict.result : null, // Show result as error if failed
      executionTime: realDuration,  // Simulated time since AI is instant/variable
      memory: "Virtual Mem"
    });

  } catch (err) {
    console.error("Execution Route Error:", err);
    res.status(500).json({ 
      status: "System Error", 
      error: "The Judge is currently unavailable. Please try again." 
    });
  }
});

// POST /api/execute/submit
router.post('/submit', async (req, res) => {
  const { code, language, problemId } = req.body;

  if (!code) return res.json({ status: "Runtime Error", error: "No code provided" });

  const startTime = process.hrtime();

  try {
    const verdict = await aiService.submitCodeWithAI(code, language, problemId);

    // Calculate time
    const diff = process.hrtime(startTime);
    const realDuration = `${(diff[0] * 1000 + diff[1] / 1e6).toFixed(0)}ms`;

    res.json({
      status: verdict.status,
      result: verdict.details,
      passedTests: verdict.passedTestCases,
      totalTests: verdict.totalTestCases,
      performance: verdict.performance,
      executionTime: realDuration
    });

  } catch (err) {
    res.status(500).json({ status: "System Error", error: "Submission Failed" });
  }
});

module.exports = router;