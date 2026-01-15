const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// --- FEATURE 1: GENERATE QUIZ ---
exports.generateQuiz = async (topic) => {
  const prompt = `
    Generate 5 multiple-choice questions (MCQs) for a Software Engineering interview on the topic: "${topic}".
    Focus on core concepts (OS, DBMS, CN, or DSA).
    
    Return ONLY a raw JSON array (no markdown formatting) with this structure:
    [
      {
        "question": "Question text",
        "options": ["A", "B", "C", "D"],
        "correctAnswer": 0, // index of correct option
        "explanation": "Detailed explanation of why."
      }
    ]
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Quiz Error:", error);
    return [];
  }
};

// --- FEATURE 2: ANALYZE JD & CREATE ROADMAP ---
exports.generateRoadmap = async (jobDescription) => {
  const prompt = `
    Act as a Senior Engineering Manager. Analyze this Job Description:
    "${jobDescription.substring(0, 3000)}" 
    
    Create a 4-week study roadmap to prepare for this role.
    Map the requirements to specific coding topics (Arrays, Graphs, SQL, etc.).
    
    Return ONLY a raw JSON object (no markdown) with this structure:
    {
      "roleTitle": "Extracted Role Title",
      "keySkills": ["Skill 1", "Skill 2"],
      "schedule": [
        {
          "week": 1,
          "focus": "Theme of the week",
          "topics": ["Topic A", "Topic B"],
          "actionItems": ["Solve 5 Array problems", "Read about Indexing"]
        },
        // ... week 2, 3, 4
      ]
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Roadmap Error:", error);
    return null;
  }
};

// --- FEATURE 3: CONVERT TO INTERVIEW STORY ---
exports.generateInterviewStory = async (title, description) => {
  const prompt = `
    Act as a Hiring Manager at a top tech company (FAANG).
    Take this standard coding problem and re-write it as a "Real-world Engineering Scenario".
    
    Problem Title: "${title}"
    Problem Description: "${description.substring(0, 1000)}"
    
    Example: Instead of "Merge Intervals", say "You are building a Calendar API for Outlook. Users have multiple meeting slots, and we need to display their busy times by merging overlapping meetings."
    
    Return ONLY a raw JSON object (no markdown) with this structure:
    {
      "company": "Name of a suitable company (e.g. Uber, Netflix, Stripe)",
      "role": "The job role (e.g. Payments Engineer)",
      "scenario": "The engaging real-world story...",
      "task": "The specific technical task translated to business terms",
      "constraints": "Real-world constraints (e.g. low latency, high availability)"
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("Story Error:", error);
    return null;
  }
};


// --- FEATURE 4: AI VIRTUAL JUDGE ---
exports.validateCodeWithAI = async (code, language, problemSlug) => {
  const prompt = `
    Act as a Strict Online Judge (like LeetCode or HackerRank).
    
    1. Problem: "${problemSlug}" (Use your internal knowledge of this famous problem's requirements and edge cases).
    2. Language: ${language}
    3. User Code:
    \`\`\`
    ${code}
    \`\`\`

    TASK:
    - Analyze the code logic.
    - "Mentally" run it against 3 standard test cases for this problem.
    - Check for syntax errors, infinite loops, or logical flaws.

    RETURN ONLY RAW JSON (No Markdown, No Explanations outside JSON):
    {
      "status": "Accepted" | "Wrong Answer" | "Runtime Error" | "Compilation Error",
      "result": "Output of the first test case or the Error Message",
      "details": "Brief explanation: 'Passed 3/3 test cases' or 'Failed on input, expected'"
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Clean up markdown formatting if Gemini adds it
    const text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Judge Error:", error);
    return {
      status: "System Error",
      result: "Judge is unresponsive",
      details: error.message
    };
  }
};

// --- FEATURE 5: SUBMIT CODE (STRICT JUDGE) ---
exports.submitCodeWithAI = async (code, language, problemSlug) => {
  const prompt = `
    Act as a Strict Online Judge for a competitive programming platform.
    
    1. Problem: "${problemSlug}"
    2. Language: ${language}
    3. User Code:
    \`\`\`
    ${code}
    \`\`\`

    TASK:
    - Mentally run this code against 10 HIDDEN TEST CASES (including Large Inputs, Negative Numbers, Empty Arrays, Max Integers).
    - Check for Time Limit Exceeded (inefficient loops) or Memory Limit Exceeded.
    
    RETURN ONLY RAW JSON:
    {
      "status": "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Runtime Error",
      "totalTestCases": 10,
      "passedTestCases": 10, // or less if failed
      "details": "All 10 test cases passed!" or "Failed on hidden input: very large array",
      "performance": "Beats 85% of users (Estimated)"
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("Submit Error:", error);
    return {
      status: "System Error",
      details: "Submission service unavailable."
    };
  }
};