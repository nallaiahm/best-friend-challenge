const crypto = require('crypto');
const { generateUniqueRoomCode } = require('../utils/roomCode');

const rooms = {};

function generatePlayerId() {
  return crypto.randomUUID();
}

function createRoom(hostName, questions) {
  const roomCode = generateUniqueRoomCode((code) => Boolean(rooms[code]));
  const hostId = generatePlayerId();

  const room = {
    roomCode,
    status: 'waiting',
    createdAt: new Date().toISOString(),
    hostId,
    guestId: null,
    questions: questions.map((q) => ({
      questionText: q.questionText.trim(),
      options: q.options.map((opt) => opt.trim()),
      correctOptionIndex: q.correctOptionIndex,
    })),
    players: {
      [hostId]: {
        id: hostId,
        name: hostName.trim(),
        role: 'host',
        answers: [],
        score: 0,
        completed: false,
      },
    },
  };

  rooms[roomCode] = room;
  return room;
}

function getRoomByCode(roomCode) {
  if (!roomCode) return undefined;
  return rooms[roomCode.toUpperCase()];
}

function addGuestToRoom(roomCode, guestName) {
  const room = getRoomByCode(roomCode);
  if (!room) {
    throw new Error('Room not found.');
  }

  const guestId = generatePlayerId();
  const guest = {
    id: guestId,
    name: guestName.trim(),
    role: 'guest',
    answers: [],
    score: 0,
    completed: false,
  };

  room.guestId = guestId;
  room.players[guestId] = guest;
  room.status = 'active';

  return guest;
}

function getPlayer(room, playerId) {
  if (!room) return undefined;
  return room.players[playerId];
}

function recordAnswer(roomCode, playerId, questionIndex, selectedOption, timeTaken) {
  const room = getRoomByCode(roomCode);
  if (!room) {
    throw new Error('Room not found.');
  }

  const player = getPlayer(room, playerId);
  if (!player) {
    throw new Error('Player not found in this room.');
  }

  const question = room.questions[questionIndex];
  if (!question) {
    throw new Error('Invalid question index.');
  }

  const isCorrect =
    selectedOption !== null &&
    selectedOption !== undefined &&
    selectedOption === question.correctOptionIndex;

  player.answers.push({
    questionIndex,
    selectedOption: selectedOption === undefined ? null : selectedOption,
    isCorrect,
    timeTaken: typeof timeTaken === 'number' ? timeTaken : 0,
  });

  if (isCorrect) {
    player.score += 1;
  }

  if (player.answers.length >= room.questions.length) {
    player.completed = true;
  }

  const host = room.players[room.hostId];
  const guest = room.guestId ? room.players[room.guestId] : null;

  if (host && guest && host.completed && guest.completed) {
    room.status = 'completed';
  }

  return player;
}

module.exports = {
  rooms,
  createRoom,
  getRoomByCode,
  addGuestToRoom,
  getPlayer,
  recordAnswer,
};
