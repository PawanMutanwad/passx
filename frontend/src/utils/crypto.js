import CryptoJS from 'crypto-js';

// Simple AES encrypt/decrypt wrapper using master password.
// For learning/demo only — upgrade to PBKDF2 + AES-GCM before production.

export function encryptText(plain, masterPassword) {
  if (!masterPassword) return '';
  return CryptoJS.AES.encrypt(plain, masterPassword).toString();
}

export function decryptText(ciphertext, masterPassword) {
  if (!ciphertext || !masterPassword) return '';
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, masterPassword);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (e) {
    return '';
  }
}
