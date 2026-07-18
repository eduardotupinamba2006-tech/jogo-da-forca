const WORDS = [
  'JAVASCRIPT', 'PROGRAMACAO', 'COMPUTADOR', 'TECLADO', 'NAVEGADOR',
  'ALGORITMO', 'FUNCAO', 'VARIAVEL', 'INTERNET', 'DESENVOLVEDOR',
];

const PARTS = ['head', 'body', 'arm-left', 'arm-right', 'leg-left', 'leg-right'];
const MAX_ERRORS = 6;

const wordEl = document.getElementById('word');
const keyboardEl = document.getElementById('keyboard');
const errorCountEl = document.getElementById('error-count');
const messageEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');

let secretWord = '';
let guessed = [];
let errors = 0;
let finished = false;

function pickWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function renderWord() {
  wordEl.textContent = secretWord
    .split('')
    .map(letter => (guessed.includes(letter) ? letter : '_'))
    .join(' ');
}

function renderHangman() {
  PARTS.forEach((id, i) => {
    document.getElementById(id).style.display = i < errors ? 'block' : 'none';
  });
}

function buildKeyboard() {
  keyboardEl.innerHTML = '';
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(letter => {
    const btn = document.createElement('button');
    btn.className = 'key-btn';
    btn.textContent = letter;
    btn.addEventListener('click', () => handleGuess(letter, btn));
    keyboardEl.appendChild(btn);
  });
}

function handleGuess(letter, btn) {
  if (finished || guessed.includes(letter)) return;
  guessed.push(letter);
  btn.disabled = true;

  if (secretWord.includes(letter)) {
    btn.classList.add('correct');
  } else {
    btn.classList.add('wrong');
    errors++;
    errorCountEl.textContent = errors;
    renderHangman();
  }

  renderWord();
  checkGameEnd();
}

function checkGameEnd() {
  const won = secretWord.split('').every(letter => guessed.includes(letter));
  if (won) {
    finished = true;
    messageEl.textContent = 'Você venceu! 🎉';
    messageEl.className = 'message win';
    disableKeyboard();
  } else if (errors >= MAX_ERRORS) {
    finished = true;
    wordEl.textContent = secretWord.split('').join(' ');
    messageEl.textContent = 'Você perdeu! 💀';
    messageEl.className = 'message lose';
    disableKeyboard();
  }
}

function disableKeyboard() {
  keyboardEl.querySelectorAll('.key-btn').forEach(btn => btn.disabled = true);
}

function restart() {
  secretWord = pickWord();
  guessed = [];
  errors = 0;
  finished = false;
  errorCountEl.textContent = 0;
  messageEl.textContent = '';
  messageEl.className = 'message';
  renderWord();
  renderHangman();
  buildKeyboard();
}

document.addEventListener('keydown', (e) => {
  const letter = e.key.toUpperCase();
  if (/^[A-Z]$/.test(letter)) {
    const btn = [...keyboardEl.querySelectorAll('.key-btn')].find(b => b.textContent === letter);
    if (btn && !btn.disabled) handleGuess(letter, btn);
  }
});

restartBtn.addEventListener('click', restart);

restart();
