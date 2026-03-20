import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './Quiz.css';

export default function Quiz() {
  const [searchParams] = useSearchParams();
  const topic = searchParams.get('topic');
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = topic
      ? `/api/quiz?topic=${encodeURIComponent(topic)}&count=10`
      : '/api/quiz?count=15';
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(console.error);
  }, [topic]);

  if (loading) {
    return (
      <div className="quiz-loading">
        <div className="spinner" />
        <p>Loading questions…</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-empty">
        <p>No questions found for this topic.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
      </div>
    );
  }

  const q = questions[current];
  const isLast = current === questions.length - 1;

  const handleSelect = (idx) => {
    if (!confirmed) setSelected(idx);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
  };

  const handleNext = () => {
    const newAnswers = [...answers, { question: q, selected }];
    if (isLast) {
      navigate('/results', { state: { answers: newAnswers } });
    } else {
      setAnswers(newAnswers);
      setCurrent(current + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  const getOptionClass = (idx) => {
    if (!confirmed) return selected === idx ? 'option selected' : 'option';
    if (idx === q.answer) return 'option correct';
    if (idx === selected && idx !== q.answer) return 'option incorrect';
    return 'option';
  };

  return (
    <div className="quiz">
      <div className="quiz-header">
        <div className="quiz-meta">
          <span className="quiz-topic">{topic || 'All Topics'}</span>
          <span className="quiz-progress">{current + 1} / {questions.length}</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((current) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="quiz-card">
        <p className="question-topic">{q.topic}</p>
        <h2 className="question-text">{q.question}</h2>

        <div className="options">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              className={getOptionClass(idx)}
              onClick={() => handleSelect(idx)}
              disabled={confirmed}
            >
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>

        {confirmed && (
          <div className={`explanation ${selected === q.answer ? 'correct-bg' : 'incorrect-bg'}`}>
            <strong>{selected === q.answer ? '✓ Correct!' : '✗ Incorrect'}</strong>
            <p>{q.explanation}</p>
          </div>
        )}

        <div className="quiz-actions">
          {!confirmed ? (
            <button
              className="btn btn-primary"
              onClick={handleConfirm}
              disabled={selected === null}
            >
              Confirm Answer
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleNext}>
              {isLast ? 'See Results' : 'Next Question →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
