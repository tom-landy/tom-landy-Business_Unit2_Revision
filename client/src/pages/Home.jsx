import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const TOPIC_ICONS = {
  'Market Research': '🔍',
  'Target Market & Segmentation': '🎯',
  'Marketing Objectives': '📋',
  'The Promotional Mix': '📣',
  'Digital Marketing': '💻',
  'Branding': '🏷️',
  'Campaign Planning & Budget': '📅',
  'Measuring Campaign Effectiveness': '📊',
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
        <h1>Developing a Marketing Campaign</h1>
        <p className="subtitle">
          Business Unit 2 Revision &mdash; test your knowledge and ace your exam.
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
          <li>Always justify <strong>why</strong> a promotional method suits the target market — don't just name it.</li>
          <li>Know the difference between <strong>primary and secondary</strong> research, and <strong>qualitative vs quantitative</strong>.</li>
          <li>Remember <strong>SMART objectives</strong> — examiners love checking you can apply this.</li>
          <li>When evaluating a campaign, always consider <strong>ROI, KPIs, and conversion rate</strong>.</li>
          <li>Review past papers and mark schemes to understand what examiners expect.</li>
        </ul>
      </section>
    </div>
  );
}
