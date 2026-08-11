const express = require('express');
const {
  createQuiz,
  joinQuiz,
  getQuiz,
  submitAnswer,
  getResult,
} = require('../controllers/quizController');
const {
  validateCreateQuiz,
  validateJoinQuiz,
  validateSubmitAnswer,
} = require('../middleware/validateRequest');

const router = express.Router();

router.post('/createQuiz', validateCreateQuiz, createQuiz);

router.post('/joinQuiz', validateJoinQuiz, joinQuiz);

router.get('/quiz/:roomCode', getQuiz);

router.post('/submitAnswer', validateSubmitAnswer, submitAnswer);

router.get('/result/:roomCode', getResult);

module.exports = router;
