// Santa's Backup Reindeer: The One-Line Naming Contest (make.fun).
// Prints exactly one line, at most 160 characters: the backup reindeer's
// name and the joke that comes with him. No input, no network, no randomness,
// so every run prints the same line.
//
// Local run:  node main.ts

const line =
  "Meet Standby Stan: 200 years on the bench, and he only flies when Santa's GPS dies over the Pacific, rerouting by politely announcing, 'Recalculating...'";

if (line.length > 160) {
  console.error(`error: line is ${line.length} characters, over the 160 limit`);
  process.exit(1);
}

console.log(line);
