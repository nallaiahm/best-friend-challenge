const store = require('../data/store');
const { computeResults } = require('../utils/scoreCalculator');
const { asyncHandler } = require('../middleware/errorHandler');

const createQuiz = asyncHandler(async (req, res) => {
  const { hostName, questions } = req.body;

  const room = store.createRoom(hostName, questions);

  return res.status(201).json({
    success: true,
    message: 'Quiz created successfully.',
    roomCode: room.roomCode,
    playerId: room.hostId,
    role: 'host',
    totalQuestions: room.questions.length,
  });
});

const joinQuiz = asyncHandler(async (req, res) => {
  const { roomCode, guestName } = req.body;

  const room = store.getRoomByCode(roomCode);

  if (!room) {
    return res.status(404).json({
      success: false,
      message: 'No quiz found with that room code. Please check and try again.',
    });
  }

  if (room.guestId) {
    return res.status(409).json({
      success: false,
      message: 'This quiz room already has two players.',
    });
  }

  if (room.status === 'completed') {
    return res.status(409).json({
      success: false,
      message: 'This quiz has already been completed.',
    });
  }

  const guest = store.addGuestToRoom(room.roomCode, guestName);

  return res.status(200).json({
    success: true,
    message: 'Joined quiz successfully.',
    roomCode: room.roomCode,
    playerId: guest.id,
    role: 'guest',
    totalQuestions: room.questions.length,
  });
});

const getQuiz = asyncHandler(async (req, res) => {
  const { roomCode } = req.params;

  const room = store.getRoomByCode(roomCode);

  if (!room) {
    return res.status(404).json({
      success: false,
      message: 'No quiz found with that room code.',
    });
  }

  const sanitizedQuestions = room.questions.map((q) => ({
    questionText: q.questionText,
    options: q.options,
  }));

  const host = room.players[room.hostId];
  const guest = room.guestId ? room.players[room.guestId] : null;

  return res.status(200).json({
    success: true,
    roomCode: room.roomCode,
    status: room.status,
    hostName: host ? host.name : null,
    guestName: guest ? guest.name : null,
    totalQuestions: room.questions.length,
    questions: sanitizedQuestions,
  });
});

const submitAnswer = asyncHandler(async (req, res) => {
  const { roomCode, playerId, questionIndex, selectedOption, timeTaken } = req.body;

  const room = store.getRoomByCode(roomCode);

  if (!room) {
    return res.status(404).json({ success: false, message: 'Room not found.' });
  }

  const player = store.getPlayer(room, playerId);

  if (!player) {
    return res.status(404).json({ success: false, message: 'Player not found in this room.' });
  }

  if (questionIndex >= room.questions.length) {
    return res.status(400).json({ success: false, message: 'Invalid question index.' });
  }

  if (player.answers.length !== questionIndex) {
    return res.status(409).json({
      success: false,
      message: 'This answer was already submitted or is out of order.',
    });
  }

  const updatedPlayer = store.recordAnswer(
    room.roomCode,
    playerId,
    questionIndex,
    selectedOption,
    timeTaken
  );

  return res.status(200).json({
    success: true,
    message: 'Answer locked in.',
    locked: true,
    nextQuestionIndex: updatedPlayer.answers.length,
    completed: updatedPlayer.completed,
  });
});

const getResult = asyncHandler(async (req, res) => {
  const { roomCode } = req.params;

  const room = store.getRoomByCode(roomCode);

  if (!room) {
    return res.status(404).json({ success: false, message: 'Room not found.' });
  }

  if (!room.guestId) {
    return res.status(200).json({
      success: true,
      completed: false,
      message: 'Waiting for a second player to join.',
    });
  }

  if (room.status !== 'completed') {
    return res.status(200).json({
      success: true,
      completed: false,
      message: 'Waiting for both players to finish the quiz.',
    });
  }

  const results = computeResults(room);

  return res.status(200).json({
    success: true,
    completed: true,
    results,
  });
});

module.exports = {
  createQuiz,
  joinQuiz,
  getQuiz,
  submitAnswer,
  getResult,
};
