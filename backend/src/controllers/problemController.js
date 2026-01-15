const leetcodeService = require('../services/leetcodeService');

// --- 1. GET ALL PROBLEMS (Supports Generic Filtering) ---
// Usage: 
//   GET /api/problems (Returns everything)
//   GET /api/problems?topic=array (Returns Array problems)
//   GET /api/problems?topic=string (Returns String problems)
exports.getAllProblems = async (req, res) => {
  try {
    // Capture the topic from URL query params
    const { topic } = req.query; 

    console.log(`📥 Fetching problems... ${topic ? `(Filter: ${topic})` : '(All)'}`);

    // 1. Fetch raw list from Service (fetches 50+ problems from Python)
    const allProblems = await leetcodeService.getAllProblems();

    // Safety Check: Did we get data?
    if (!allProblems || !Array.isArray(allProblems) || allProblems.length === 0) {
      console.warn("⚠️ Warning: No problems received from LeetCode Service.");
      return res.status(500).json({ error: "No problems received from Data Service" });
    }

    // 2. If NO topic requested, return everything
    if (!topic) {
      return res.json(allProblems);
    }

    // 3. DYNAMIC FILTERING
    // We compare the requested 'topic' against the problem's tags.
    const filtered = allProblems.filter(p => {
      // Skip problems that have no tags
      if (!p.topicTags || !Array.isArray(p.topicTags)) return false;

      // Check if ANY tag matches our requested topic (Case-Insensitive)
      return p.topicTags.some(t => 
        t.slug === topic || t.name.toLowerCase() === topic.toLowerCase()
      );
    });

    console.log(`✅ Returning ${filtered.length} problems for topic: ${topic}`);
    res.json(filtered);

  } catch (error) {
    console.error("Error in getAllProblems:", error.message);
    res.status(500).json({ error: "Failed to fetch problems" });
  }
};

// --- 2. GET SINGLE PROBLEM ---
// Usage: GET /api/problems/two-sum
exports.getProblem = async (req, res) => {
  const { slug } = req.params;

  try {
    console.log(`📥 Fetching problem details: ${slug}`);
    
    const problemData = await leetcodeService.getProblemData(slug);

    if (!problemData) {
      return res.status(404).json({ error: "Problem not found" });
    }

    // Format data for Frontend
    const formattedProblem = {
      title: problemData.title,
      description: problemData.content, // HTML content
      difficulty: problemData.difficulty,
      topicTags: problemData.topicTags || [],
      // starterCode: problemData.codeSnippets 
      //   ? problemData.codeSnippets.find(s => s.lang === "JavaScript")?.code 
      //   : "// No code snippets available"
      codeSnippets: problemData.codeSnippets || []
    };

    res.json(formattedProblem);

  } catch (error) {
    console.error("Error in getProblem:", error.message);
    res.status(500).json({ error: "Server Error" });
  }
};