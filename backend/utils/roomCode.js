const ALLOWED_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 6;

function generateCandidate() {
  let code = '';
  for (let i = 0; i < CODE_LENGTH; i += 1) {
    const randomIndex = Math.floor(Math.random() * ALLOWED_CHARS.length);
    code += ALLOWED_CHARS[randomIndex];
  }
  return code;
}

function generateUniqueRoomCode(existsFn) {
  let attempts = 0;
  let code = generateCandidate();

  while (typeof existsFn === 'function' && existsFn(code)) {
    code = generateCandidate();
    attempts += 1;
    if (attempts > 1000) {
      throw new Error('Unable to generate a unique room code. Please try again.');
    }
  }

  return code;
}

module.exports = {
  generateUniqueRoomCode,
  CODE_LENGTH,
};
