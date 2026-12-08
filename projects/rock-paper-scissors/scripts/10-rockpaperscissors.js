// ---------- score (saved in the browser, so it stays after refresh) ----------
let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

updateScoreElement();

// ---------- play one round ----------
function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = '';

  if (playerMove === 'scissors') {
    if (computerMove === 'rock') {
      result = 'You lose.';
    } else if (computerMove === 'paper') {
      result = 'You Win!.';
    } else if (computerMove === 'scissors') {
      result = 'Tie.';
    }

  } else if (playerMove === 'paper') {
    if (computerMove === 'rock') {
      result = 'You Win!.';
    } else if (computerMove === 'paper') {
      result = 'Tie.';
    } else if (computerMove === 'scissors') {
      result = 'You lose.';
    }

  } else if (playerMove === 'rock') {
    if (computerMove === 'rock') {
      result = 'Tie.';
    } else if (computerMove === 'paper') {
      result = 'You lose.';
    } else if (computerMove === 'scissors') {
      result = 'You Win!.';
    }
  }

  if (result === 'You Win!.') {
    score.wins += 1;
  } else if (result === 'You lose.') {
    score.losses += 1;
  } else if (result === 'Tie.') {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score));

  updateScoreElement();

  // show the result on the page (a sticky-note style message)
  const resultElement = document.querySelector('.js-result');
  const messages = {
    'You Win!.': 'You win! ♥',
    'You lose.': 'You lose, try again!',
    'Tie.': "It's a tie!"
  };
  resultElement.textContent = messages[result];
  resultElement.className = 'js-result result ' +
    (result === 'You Win!.' ? 'win' : result === 'You lose.' ? 'lose' : 'tie');
  void resultElement.offsetWidth;            // restart the little bounce animation
  resultElement.classList.add('flash');

  // show both picks side by side
  document.querySelector('.js-move').innerHTML = `
    <div class="side"><img src="images/${playerMove}.png" alt="${playerMove}">You</div>
    <span class="vs">VS</span>
    <div class="side"><img src="images/${computerMove}.png" alt="${computerMove}">Computer</div>`;
}

// ---------- reset ----------
function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  updateScoreElement();

  document.querySelector('.js-move').innerHTML = '';
  const resultElement = document.querySelector('.js-result');
  resultElement.textContent = 'Score reset. Let\'s play again ♥';
  resultElement.className = 'js-result result';
}

// ---------- scoreboard ----------
function updateScoreElement() {
  document.querySelector('.js-wins').textContent = score.wins;
  document.querySelector('.js-losses').textContent = score.losses;
  document.querySelector('.js-ties').textContent = score.ties;
  document.querySelector('.js-score').textContent =
    `wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`;
}

// ---------- computer picks randomly ----------
function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = 'rock';
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = 'paper';
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = 'scissors';
  }

  return computerMove;
}
