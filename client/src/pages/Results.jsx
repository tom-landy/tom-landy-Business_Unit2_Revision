import { useLocation, useNavigate } from 'react-router-dom';
import './Results.css';

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.answers) {
    navigate('/');
    return null;
  }

  const { answers } = state;
  const correct = answers.filter((a) => a.selected === a.question.answer).length;
  const total = answers.length;
  const pct = Math.round((correct / total) * 100);

  const grade = pct >= 80 ? { label: 'Excellent!', color: '#16a34a', emoji: '🏆' }
    : pct >= 60 ? { label: 'Good work!', color: '#d97706', emoji: '👍' }
    : { label: 'Keep revising!', color: '#dc2626', emoji: '📖' };

  return (
    <div className="results">
      <div className="results-summary">
        <div className="results-emoji">{grade.emoji}</div>
        <h1>{grade.label}</h1>
        <p className="score-text">
          You scored <strong>{correct}</strong> out of <strong>{total}</strong>
        </p>
        <div className="score-circle" style={{ '--pct': pct, '--color': grade.color }}>
          <svg viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="16" fill="none" stroke="#e2e8f0" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="16"
              fill="none"
              stroke={grade.color}
              strokeWidth="3"
              strokeDasharray={`${pct} 100`}
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
              pathLength="100"
            />
          </svg>
          <span style={{ color: grade.color }}>{pct}%</span>
        </div>
        <div className="results-actions">
          <button className="btn btn-primary" onClick={() => navigate('/quiz')}>
            Try Again
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Home
          </button>
        </div>
      </div>

      <div className="review-section">
        <h2>Review Your Answers</h2>
        {answers.map((a, i) => {
          const isCorrect = a.selected === a.question.answer;
          return (
            <div key={i} className={`review-card ${isCorrect ? 'review-correct' : 'review-incorrect'}`}>
              <div className="review-header">
                <span className="review-num">Q{i + 1}</span>
                <span className="review-topic">{a.question.topic}</span>
                <span className="review-badge">{isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
              </div>
              <p className="review-question">{a.question.question}</p>
              {!isCorrect && (
                <div className="review-detail">
                  <p><strong>Your answer:</strong> {a.question.options[a.selected]}</p>
                  <p><strong>Correct answer:</strong> {a.question.options[a.question.answer]}</p>
                </div>
              )}
              <p className="review-explanation">{a.question.explanation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
