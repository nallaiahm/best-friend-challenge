import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 12000,
});

export function extractErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (error.response && error.response.data && error.response.data.message) {
      return error.response.data.message;
    }
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out. Please check your connection and try again.';
    }
    if (!error.response) {
      return 'Could not reach the server. Please make sure the backend is running.';
    }
  }
  return 'Something went wrong. Please try again.';
}

export function createQuiz(payload) {
  return apiClient.post('/createQuiz', payload).then((res) => res.data);
}

export function joinQuiz(payload) {
  return apiClient.post('/joinQuiz', payload).then((res) => res.data);
}

export function getQuiz(roomCode) {
  return apiClient.get(`/quiz/${roomCode}`).then((res) => res.data);
}

export function submitAnswer(payload) {
  return apiClient.post('/submitAnswer', payload).then((res) => res.data);
}

export function getResult(roomCode) {
  return apiClient.get(`/result/${roomCode}`).then((res) => res.data);
}

export default apiClient;
