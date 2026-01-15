const express = require('express');
const router = express.Router();

// POST /api/visualize
router.post('/', async (req, res) => {
  const { code, problemId } = req.body;

  console.log(`Generating visualization for ${problemId}`);

  // MOCK AI RESPONSE (The "Script" for the Movie)
  // In Phase 20, we will replace this with a real call to Gemini 1.5 Flash
  const mockTrace = [
    {
      step: 1,
      line: 2,
      variables: { map: "{}" },
      explanation: "Initializing an empty hash map to store numbers we have seen.",
      highlight: "map"
    },
    {
      step: 2,
      line: 3,
      variables: { map: "{}", i: 0 },
      explanation: "Starting the loop. i points to index 0 (value: 2).",
      highlight: "loop_start"
    },
    {
      step: 3,
      line: 4,
      variables: { map: "{}", i: 0, num: 2, diff: 7 },
      explanation: "Calculating difference: 9 - 2 = 7. We need to find 7 in the map.",
      highlight: "calc_diff"
    },
    {
      step: 4,
      line: 5,
      variables: { map: "{}", i: 0, found: false },
      explanation: "Is 7 in the map? No. We haven't seen it yet.",
      highlight: "check_map"
    },
    {
      step: 5,
      line: 8,
      variables: { map: "{2: 0}", i: 0 },
      explanation: "Adding 2 to the map with its index 0.",
      highlight: "add_map"
    },
    {
      step: 6,
      line: 3,
      variables: { map: "{2: 0}", i: 1 },
      explanation: "Next iteration. i points to index 1 (value: 7).",
      highlight: "loop_next"
    },
    {
      step: 7,
      line: 4,
      variables: { map: "{2: 0}", i: 1, num: 7, diff: 2 },
      explanation: "Calculating difference: 9 - 7 = 2. We need to find 2.",
      highlight: "calc_diff"
    },
    {
      step: 8,
      line: 5,
      variables: { map: "{2: 0}", i: 1, found: true },
      explanation: "Is 2 in the map? YES! We found the pair.",
      highlight: "check_map_success"
    },
    {
      step: 9,
      line: 6,
      variables: { result: "[0, 1]" },
      explanation: "Returning the current index (1) and the stored index (0).",
      highlight: "return"
    }
  ];

  setTimeout(() => {
    res.json({ trace: mockTrace });
  }, 1500); // Simulate AI thinking time
});

module.exports = router;