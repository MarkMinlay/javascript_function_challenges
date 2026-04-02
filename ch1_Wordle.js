//Given two strings, secret and guess, which are guaranteed to be of the same length (5 letters), 
//determine how many characters are correct and in the exact same position.

function wordleGuess(secret, guess) {
  const secret_letters = secret.split('');
  const guess_letters = guess.split('');
  let correct_counter = 0;
  for (let i = 0; i < guess_letters.length; i++) {
    if(guess_letters[i] == secret_letters[i]){
      correct_counter++;
    }
  }
  return correct_counter;
}

console.log(wordleGuess("CODEX", "COINS"));