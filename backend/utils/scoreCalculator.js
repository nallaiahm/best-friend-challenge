function computeResults(room) {
  const host = room.players[room.hostId];
  const guest = room.guestId ? room.players[room.guestId] : null;

  if (!host || !guest) {
    throw new Error('Both players must be present to compute results.');
  }

  const totalQuestions = room.questions.length;
  let matchingAnswers = 0;

  const questionBreakdown = room.questions.map((question, index) => {
    const hostAnswer = host.answers.find((a) => a.questionIndex === index) || null;
    const guestAnswer = guest.answers.find((a) => a.questionIndex === index) || null;

    const bothSelectedSame =
      hostAnswer &&
      guestAnswer &&
      hostAnswer.selectedOption !== null &&
      hostAnswer.selectedOption === guestAnswer.selectedOption;

    if (bothSelectedSame) {
      matchingAnswers += 1;
    }

    return {
      questionText: question.questionText,
      options: question.options,
      correctOptionIndex: question.correctOptionIndex,
      hostSelectedOption: hostAnswer ? hostAnswer.selectedOption : null,
      hostIsCorrect: hostAnswer ? hostAnswer.isCorrect : false,
      guestSelectedOption: guestAnswer ? guestAnswer.selectedOption : null,
      guestIsCorrect: guestAnswer ? guestAnswer.isCorrect : false,
      bothMatched: Boolean(bothSelectedSame),
    };
  });

  const matchPercentage =
    totalQuestions === 0 ? 0 : Math.round((matchingAnswers / totalQuestions) * 100);

  let winner = 'draw';
  if (host.score > guest.score) {
    winner = 'host';
  } else if (guest.score > host.score) {
    winner = 'guest';
  }

  return {
    roomCode: room.roomCode,
    totalQuestions,
    matchPercentage,
    winner,
    winnerName: winner === 'draw' ? null : winner === 'host' ? host.name : guest.name,
    host: {
      name: host.name,
      score: host.score,
      totalQuestions,
    },
    guest: {
      name: guest.name,
      score: guest.score,
      totalQuestions,
    },
    questions: questionBreakdown,
  };
}

module.exports = {
  computeResults,
};
