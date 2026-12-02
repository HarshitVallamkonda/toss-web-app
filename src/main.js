import './style.css';

const coinTab = document.querySelector('#coin-tab');
const diceTab = document.querySelector('#dice-tab');
const tossButton = document.querySelector('#toss-button');
const buttonLabel = document.querySelector('#button-label');
const coin = document.querySelector('#coin');
const dice = document.querySelector('#dice');
const resultTitle = document.querySelector('#result-title');
const themeToggle = document.querySelector('#theme-toggle');

let mode = 'coin';
let tossing = false;

const random = (max) => Math.floor(Math.random() * max);

function setMode(nextMode) {
  mode = nextMode;
  const isCoin = mode === 'coin';
  coinTab.classList.toggle('active', isCoin);
  diceTab.classList.toggle('active', !isCoin);
  coinTab.setAttribute('aria-selected', String(isCoin));
  diceTab.setAttribute('aria-selected', String(!isCoin));
  coin.classList.toggle('hidden', !isCoin);
  if (isCoin) {
    coin.classList.remove('flipping', 'tails');
    coin.setAttribute('aria-label', 'Heads');
  }
  dice.classList.toggle('hidden', isCoin);
  resultTitle.textContent = isCoin ? 'Heads' : 'One';
  buttonLabel.textContent = isCoin ? 'TOSS COIN' : 'ROLL DICE';
}

function updateDiceFace(value) {
  dice.dataset.face = String(value);
  dice.setAttribute('aria-label', `Dice showing ${value}`);
}

function toss() {
  if (tossing) return;
  tossing = true;
  tossButton.disabled = true;

  if (mode === 'coin') {
    const result = random(2) === 0 ? 'Heads' : 'Tails';
    coin.classList.remove('flipping', 'tails');
    void coin.offsetWidth;
    coin.classList.add('flipping');
    if (result === 'Tails') coin.classList.add('tails');
    setTimeout(() => {
      coin.classList.remove('flipping');
      coin.classList.toggle('tails', result === 'Tails');
      coin.setAttribute('aria-label', result);
      resultTitle.textContent = result;
      tossing = false;
      tossButton.disabled = false;
    }, 1150);
  } else {
    const result = random(6) + 1;
    dice.classList.remove('rolling');
    void dice.offsetWidth;
    dice.classList.add('rolling');
    const names = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];
    setTimeout(() => {
      dice.classList.remove('rolling');
      updateDiceFace(result);
      resultTitle.textContent = names[result - 1];
      tossing = false;
      tossButton.disabled = false;
    }, 900);
  }
}

coinTab.addEventListener('click', () => setMode('coin'));
diceTab.addEventListener('click', () => setMode('dice'));
tossButton.addEventListener('click', toss);
themeToggle.addEventListener('click', () => document.body.classList.toggle('dark'));
document.addEventListener('keydown', (event) => {
  if (event.code === 'Space' && event.target === document.body) {
    event.preventDefault();
    toss();
  }
});

updateDiceFace(1);
