const express = require('express');
const router = express.Router();

// GET /api/achievements
router.get('/', (req, res) => {
  // TODO: In Phase 20, we will fetch this from the User/Submission MongoDB models.
  
  // 1. Generate Activity Heatmap (Last 365 days)
  const heatmapData = [];
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Randomize activity: 30% chance of 0, else 1-5 submissions
    const count = Math.random() > 0.7 ? Math.floor(Math.random() * 5) : 0;
    
    heatmapData.push({
      date: date.toISOString().split('T')[0],
      count: count
    });
  }

  // 2. Mock User Stats
  const stats = {
    totalSolved: 142,
    easy: 80,
    medium: 50,
    hard: 12,
    streak: 8,
    globalRank: 12405,
    recentBadges: ["Graph Guru", "30-Day Streak", "Pythonista"],
    activity: heatmapData.reverse() // Oldest to newest
  };

  res.json(stats);
});

module.exports = router;