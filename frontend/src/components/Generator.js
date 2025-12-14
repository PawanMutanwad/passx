// src/components/Generator.js
export function generatePassword(
  length = 16,
  opts = { upper: true, lower: true, numbers: true, symbols: false }
) {
  const U = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const L = "abcdefghijklmnopqrstuvwxyz";
  const N = "0123456789";
  const S = "!@#$%^&*()-_+=[]{}<>?,.";

  let chars = "";
  if (opts.upper) chars += U;
  if (opts.lower) chars += L;
  if (opts.numbers) chars += N;
  if (opts.symbols) chars += S;

  if (!chars) return "";

  let pw = "";
  for (let i = 0; i < length; i++) {
    pw += chars[Math.floor(Math.random() * chars.length)];
  }
  return pw;
}

export default generatePassword;
