function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateCreateQuiz(req, res, next) {
  const { hostName, questions } = req.body || {};

  if (!isNonEmptyString(hostName)) {
    return res.status(400).json({ success: false, message: 'Host name is required.' });
  }

  if (hostName.trim().length > 40) {
    return res
      .status(400)
      .json({ success: false, message: 'Host name must be 40 characters or fewer.' });
  }

  if (!Array.isArray(questions) || questions.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: 'At least one question is required.' });
  }

  if (questions.length > 50) {
    return res
      .status(400)
      .json({ success: false, message: 'A quiz can have at most 50 questions.' });
  }

  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];

    if (!q || !isNonEmptyString(q.questionText)) {
      return res
        .status(400)
        .json({ success: false, message: `Question ${i + 1} is missing its text.` });
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      return res
        .status(400)
        .json({ success: false, message: `Question ${i + 1} must have exactly 4 options.` });
    }

    const allOptionsFilled = q.options.every((opt) => isNonEmptyString(opt));
    if (!allOptionsFilled) {
      return res
        .status(400)
        .json({ success: false, message: `Question ${i + 1} has one or more empty options.` });
    }

    const correctIndex = q.correctOptionIndex;
    if (
      typeof correctIndex !== 'number' ||
      !Number.isInteger(correctIndex) ||
      correctIndex < 0 ||
      correctIndex > 3
    ) {
      return res.status(400).json({
        success: false,
        message: `Question ${i + 1} must have a valid correct answer selected.`,
      });
    }
  }

  next();
}

function validateJoinQuiz(req, res, next) {
  const { roomCode, guestName } = req.body || {};

  if (!isNonEmptyString(roomCode)) {
    return res.status(400).json({ success: false, message: 'Room code is required.' });
  }

  if (!isNonEmptyString(guestName)) {
    return res.status(400).json({ success: false, message: 'Your name is required.' });
  }

  if (guestName.trim().length > 40) {
    return res
      .status(400)
      .json({ success: false, message: 'Name must be 40 characters or fewer.' });
  }

  next();
}

function validateSubmitAnswer(req, res, next) {
  const { roomCode, playerId, questionIndex, selectedOption } = req.body || {};

  if (!isNonEmptyString(roomCode)) {
    return res.status(400).json({ success: false, message: 'Room code is required.' });
  }

  if (!isNonEmptyString(playerId)) {
    return res.status(400).json({ success: false, message: 'Player ID is required.' });
  }

  if (typeof questionIndex !== 'number' || !Number.isInteger(questionIndex) || questionIndex < 0) {
    return res.status(400).json({ success: false, message: 'A valid question index is required.' });
  }

  const validSelectedOption =
    selectedOption === null ||
    (typeof selectedOption === 'number' &&
      Number.isInteger(selectedOption) &&
      selectedOption >= 0 &&
      selectedOption <= 3);

  if (!validSelectedOption) {
    return res
      .status(400)
      .json({ success: false, message: 'selectedOption must be 0-3 or null.' });
  }

  next();
}

module.exports = {
  validateCreateQuiz,
  validateJoinQuiz,
  validateSubmitAnswer,
};
