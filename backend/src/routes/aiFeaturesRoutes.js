const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const multer = require('multer');
const pdf = require('pdf-parse');

const upload = multer(); // For handling file uploads in memory

// 1. GET QUIZ
router.post('/quiz', async (req, res) => {
  const { topic } = req.body;
  const questions = await aiService.generateQuiz(topic);
  res.json(questions);
});

// 2. GENERATE ROADMAP (Text or File)
router.post('/roadmap', upload.single('file'), async (req, res) => {
  let jdText = req.body.text || "";

  // If a PDF file was uploaded, parse it
  if (req.file && req.file.mimetype === 'application/pdf') {
    const pdfData = await pdf(req.file.buffer);
    jdText = pdfData.text;
  }

  if (!jdText) return res.status(400).json({ error: "No Job Description provided" });

  const roadmap = await aiService.generateRoadmap(jdText);
  res.json(roadmap);
});

// 3. CONVERT PROBLEM TO STORY
router.post('/interview-story', async (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) return res.status(400).json({ error: "Missing data" });

  const story = await aiService.generateInterviewStory(title, description);
  res.json(story);
});

module.exports = router;