import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const TOPIC_ICONS = {
  'Growing the Business': '📈',
  'Organisational Structures': '🏢',
  'Human Resources': '👥',
  'Marketing': '📣',
  'Finance': '💰',
  'Influences on Business': '🌍',
};

export default function Home() {
  const [topics, setTopics] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/topics')
      .then((r) => r.json())
      .then(setTopics)
      .catch(console.error);
  }, []);

  const startQuiz = (topic = null) => {
    const params = topic ? `?topic=${encodeURIComponent(topic)}` : '';
    navigate(`/quiz${params}`);
  };

  return (
    <div className="home">
      <section className="hero">
        <h1>Business Unit 2 Revision</h1>
        <p className="subtitle">
          Test your knowledge, track your progress, and ace your exam.
        </p>
        <button className="btn btn-primary btn-large" onClick={() => startQuiz()}>
          Start Full Quiz (All Topics)
        </button>
      </section>

      <section className="topics-section">
        <h2>Revise by Topic</h2>
        <p className="section-desc">Choose a topic to focus your revision.</p>
        <div className="topic-grid">
          {topics.map((topic) => (
            <button
              key={topic}
              className="topic-card"
              onClick={() => startQuiz(topic)}
            >
              <span className="topic-icon">{TOPIC_ICONS[topic] || '📖'}</span>
              <span className="topic-name">{topic}</span>
              <span className="topic-cta">Take Quiz →</span>
            </button>
          ))}
        </div>
      </section>

      <section className="tips-section">
        <h2>Exam Tips</h2>
        <ul className="tips-list">
          <li>Read each question carefully — look for command words like <strong>explain</strong>, <strong>analyse</strong>, and <strong>evaluate</strong>.</li>
          <li>Use the <strong>PEEL</strong> structure for longer answers: Point, Evidence, Explain, Link.</li>
          <li>Always try to use <strong>business context</strong> in your answers — refer to the case study.</li>
          <li>Learn key formulas: <strong>Gross Profit = Revenue − COGS</strong>, <strong>Break-even = Fixed Costs ÷ Contribution</strong>.</li>
          <li>Review past papers and mark schemes to understand what examiners expect.</li>
        </ul>
      </section>
    </div>
  );
}
