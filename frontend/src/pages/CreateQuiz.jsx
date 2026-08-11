import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionBuilder from '../components/QuestionBuilder.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { createQuiz, extractErrorMessage } from '../services/api.js';
import { saveSession } from '../services/session.js';
import '../styles/CreateQuiz.css';

function emptyQuestion() {
  return {
    questionText: '',
    options: ['', '', '', ''],
    correctOptionIndex: null,
  };
}

function CreateQuiz() {
  const navigate = useNavigate();
  const [hostName, setHostName] = useState('');
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuestionChange = (index, updatedQuestion) => {
    setQuestions((prev) => prev.map((q, i) => (i === index ? updatedQuestion : q)));
  };

  const handleAddQuestion = () => {
    setQuestions((prev) => [...prev, emptyQuestion()]);
  };

  const handleRemoveQuestion = (index) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    if (!hostName.trim()) {
      return 'Please enter your name.';
    }
    if (questions.length === 0) {
      return 'Add at least one question.';
    }
    for (let i = 0; i < questions.length; i += 1) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        return `Question ${i + 1} needs question text.`;
      }
      if (q.options.some((opt) => !opt.trim())) {
        return `Question ${i + 1} needs all 4 options filled in.`;
      }
      if (q.correctOptionIndex === null || q.correctOptionIndex === undefined) {
        return `Question ${i + 1} needs a correct answer selected.`;
      }
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await createQuiz({ hostName, questions });
      saveSession({
        roomCode: response.roomCode,
        playerId: response.playerId,
        role: response.role,
        name: hostName.trim(),
      });
      navigate(`/waiting/${response.roomCode}`);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="text-center create-quiz-header">
        <h1>
          Create Your <span className="gradient-text">Quiz</span>
        </h1>
        <p>Write questions about yourself for your best friend to answer.</p>
      </div>

      <ErrorMessage message={error} />

      <form onSubmit={handleSubmit}>
        <div className="card create-quiz-name-card">
          <label className="form-label" htmlFor="host-name">
            Your name
          </label>
          <input
            id="host-name"
            type="text"
            className="form-input"
            placeholder="e.g. Priya"
            value={hostName}
            onChange={(e) => setHostName(e.target.value)}
            maxLength={40}
          />
        </div>

        {questions.map((question, index) => (
          <QuestionBuilder
            key={index}
            index={index}
            question={question}
            onChange={handleQuestionChange}
            onRemove={handleRemoveQuestion}
            canRemove={questions.length > 1}
          />
        ))}

        <button
          type="button"
          className="btn btn-secondary btn-block add-question-btn"
          onClick={handleAddQuestion}
        >
          ➕ Add Another Question
        </button>

        <button
          type="submit"
          className="btn btn-primary btn-large btn-block create-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating Quiz...' : '✅ Create Quiz & Get Room Code'}
        </button>
      </form>
    </div>
  );
}

export default CreateQuiz;
