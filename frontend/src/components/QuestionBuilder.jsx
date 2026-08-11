import '../styles/QuestionBuilder.css';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

function QuestionBuilder({ index, question, onChange, onRemove, canRemove }) {
  const handleTextChange = (e) => {
    onChange(index, { ...question, questionText: e.target.value });
  };

  const handleOptionChange = (optionIndex, value) => {
    const newOptions = [...question.options];
    newOptions[optionIndex] = value;
    onChange(index, { ...question, options: newOptions });
  };

  const handleCorrectChange = (optionIndex) => {
    onChange(index, { ...question, correctOptionIndex: optionIndex });
  };

  return (
    <div className="question-builder card">
      <div className="question-builder-header">
        <h3>Question {index + 1}</h3>
        {canRemove && (
          <button
            type="button"
            className="btn btn-danger-outline btn-small"
            onClick={() => onRemove(index)}
          >
            Remove
          </button>
        )}
      </div>

      <label className="form-label" htmlFor={`question-text-${index}`}>
        Question text
      </label>
      <input
        id={`question-text-${index}`}
        type="text"
        className="form-input"
        placeholder="e.g. What is my favorite food?"
        value={question.questionText}
        onChange={handleTextChange}
        maxLength={200}
      />

      <p className="form-label option-instructions">
        Fill in 4 options and select the correct one
      </p>

      <div className="options-grid">
        {question.options.map((optionValue, optionIndex) => (
          <div className="option-row" key={optionIndex}>
            <label className="option-radio">
              <input
                type="radio"
                name={`correct-option-${index}`}
                checked={question.correctOptionIndex === optionIndex}
                onChange={() => handleCorrectChange(optionIndex)}
              />
              <span className="option-badge">{OPTION_LABELS[optionIndex]}</span>
            </label>
            <input
              type="text"
              className="form-input"
              placeholder={`Option ${OPTION_LABELS[optionIndex]}`}
              value={optionValue}
              onChange={(e) => handleOptionChange(optionIndex, e.target.value)}
              maxLength={120}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuestionBuilder;
