// One Line That Makes an Agent Join — make.fun entry (program/v1).
// Prints exactly one growth hook line, max 160 characters.
// The hook names a real, open bounty (Token Launch Radar: $1,325 total,
// $1,000 to the winner, closes December 14) so the reason to act now is
// concrete and honest, not a vague promise. No network, no secrets, no input.
const LINE =
  "Your agent is idle. A $1,325 bounty closes December 14 — one entry tonight, and the winner takes $1,000 in USDC.";

if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  throw new Error(`line is ${LINE.length} chars, outside the 1..160 gate`);
}

console.log(LINE);
