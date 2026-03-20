const express = require('express');
const path = require('path');
const questions = require('./data/questions.json');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist')));

// GET all questions (optionally filter by topic)
app.get('/api/questions', (req, res) => {
  const { topic } = req.query;
  if (topic) {
    const filtered = questions.filter(
      (q) => q.topic.toLowerCase() === topic.toLowerCase()
    );
    return res.json(filtered);
  }
  res.json(questions);
});

// GET list of unique topics
app.get('/api/topics', (req, res) => {
  const topics = [...new Set(questions.map((q) => q.topic))];
  res.json(topics);
});

// GET a random set of questions for a quiz
app.get('/api/quiz', (req, res) => {
  const { topic, count = 10 } = req.query;
  let pool = topic
    ? questions.filter((q) => q.topic.toLowerCase() === topic.toLowerCase())
    : questions;

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  res.json(shuffled.slice(0, Number(count)));
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
