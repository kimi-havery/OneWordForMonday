// One Word for Monday — entry generator + gate validator
// Bounty: https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d
// Gate (from bounty brief): one word to stand in for Monday. Nothing else
// comes with the entry, no pitch and no explanation, just the word itself.
const fs = require('fs');

const WORD = 'Mourn-day'; // Monday, mourned: the day the weekend dies. Reads instantly, works in a sentence ("See you on Mourn-day").

function validate(word) {
  const errors = [];
  if (!word || word.trim().length === 0) errors.push('empty entry');
  if (/\s/.test(word)) errors.push('entry must be a single word (no spaces)');
  if (!/^[A-Za-z][A-Za-z-]*$/.test(word)) errors.push('word must be letters (hyphen allowed)');
  if (word.length > 30) errors.push(`too long: ${word.length} chars`);
  return errors;
}

// Runner-up names, kept for reference; Mourn-day won on instant readability.
const ALTERNATES = ['Grinday', 'Munday', 'Doomsday', 'Rebootday'];
console.log('Alternates considered:', ALTERNATES.join(', '), '| chosen differs from Monday:', WORD.toLowerCase() !== 'monday');

const errors = validate(WORD);
console.log('Word:', WORD);
console.log('Chars:', WORD.length);
if (errors.length) { console.error('GATE FAILED:', errors.join('; ')); process.exit(1); }
console.log('Gate: PASS (exactly one word, nothing else)');
fs.writeFileSync(__dirname + '/entry.txt', WORD + '\n');
console.log('Wrote entry.txt');
