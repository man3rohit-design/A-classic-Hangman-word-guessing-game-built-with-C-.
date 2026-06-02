/**
 * game.js — Core game logic engine
 */

const DIFFICULTY_CONFIG = {
  easy:   { lives: 8,  label: "Easy",   color: "#4caf76" },
  medium: { lives: 6,  label: "Medium", color: "#e8c547" },
  hard:   { lives: 4,  label: "Hard",   color: "#e05c3a" },
};

const SCORE = {
  CORRECT_GUESS: 10,
  WRONG_GUESS:   -5,
  WIN:           50,
  HINT:          -20,
};

// Hangman body parts revealed in order
const BODY_PARTS = [
  'part-head',
  'part-body',
  'part-arm-l',
  'part-arm-r',
  'part-leg-l',
  'part-leg-r',
  'part-eyes',
];

const Game = (() => {
  let state = null;

  function newGame(category, difficulty, playerName) {
    const wordEntry = getRandomWord(category, difficulty);
    const config = DIFFICULTY_CONFIG[difficulty];

    state = {
      playerName,
      category,
      difficulty,
      word:           wordEntry.word.toUpperCase(),
      hint:           wordEntry.hint,
      maxLives:       config.lives,
      livesLeft:      config.lives,
      guessedLetters: new Set(),
      wrongLetters:   [],
      roundScore:     0,
      hintUsed:       false,
      status:         'playing', // 'playing' | 'won' | 'lost'
      startedAt:      Date.now(),
    };
    return state;
  }

  function guessLetter(letter) {
    if (!state || state.status !== 'playing') return null;
    letter = letter.toUpperCase();
    if (state.guessedLetters.has(letter)) return { result: 'already_guessed' };

    state.guessedLetters.add(letter);

    if (state.word.includes(letter)) {
      // Correct guess
      state.roundScore += SCORE.CORRECT_GUESS;
      const allGuessed = [...state.word].every(l => state.guessedLetters.has(l));
      if (allGuessed) {
        state.status = 'won';
        state.roundScore += SCORE.WIN;
      }
      return { result: 'correct', status: state.status };
    } else {
      // Wrong guess
      state.wrongLetters.push(letter);
      state.roundScore += SCORE.WRONG_GUESS;
      state.livesLeft--;
      if (state.livesLeft <= 0) {
        state.status = 'lost';
      }
      return { result: 'wrong', status: state.status };
    }
  }

  function useHint() {
    if (!state || state.hintUsed || state.status !== 'playing') return null;
    state.hintUsed = true;
    state.roundScore += SCORE.HINT;
    return state.hint;
  }

  function getWordDisplay() {
    if (!state) return [];
    return [...state.word].map(letter => ({
      letter,
      revealed: state.guessedLetters.has(letter),
    }));
  }

  function getWrongCount() {
    return state ? state.maxLives - state.livesLeft : 0;
  }

  function getPartsToShow() {
    const wrong = getWrongCount();
    // Scale wrong guesses to 7 body parts
    const partsPerWrong = Math.ceil(BODY_PARTS.length / (state ? state.maxLives : 6));
    const count = Math.min(wrong * partsPerWrong, BODY_PARTS.length);
    // If lost, show all
    if (state && state.status === 'lost') return BODY_PARTS.slice();
    return BODY_PARTS.slice(0, count);
  }

  function getState() { return state; }

  function endRound() {
    if (!state) return null;
    const duration = Math.round((Date.now() - state.startedAt) / 1000);
    return {
      word:        state.word,
      category:    state.category,
      difficulty:  state.difficulty,
      status:      state.status,
      roundScore:  Math.max(0, state.roundScore),
      hintUsed:    state.hintUsed,
      wrongLetters: state.wrongLetters,
      duration,
    };
  }

  return { newGame, guessLetter, useHint, getWordDisplay, getWrongCount, getPartsToShow, getState, endRound };
})();
