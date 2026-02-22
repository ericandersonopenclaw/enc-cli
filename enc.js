#!/usr/bin/env node
/**
 * enc - Simple encrypt/decrypt CLI
 * Usage: enc <encrypt|decrypt> <text> [password]
 */

const crypto = require('crypto');
const args = process.argv.slice(2);
const cmd = args[0];
const text = args[1];
const password = args[2] || 'default';

const algorithm = 'aes-256-cbc';
const key = crypto.scryptSync(password, 'salt', 32);
const iv = Buffer.alloc(16, 0);

if (!cmd || cmd === '--help' || cmd === '-h') {
  console.log(`enc 🦞 - Simple encrypt/decrypt

Usage: enc <encrypt|decrypt> <text> [password]

Examples:
  enc encrypt "secret message"
  enc decrypt <encrypted-text>
  enc encrypt "data" mypassword
`);
  process.exit(0);
}

if (!text) {
  console.log('❌ Please provide text');
  process.exit(1);
}

try {
  if (cmd === 'encrypt' || cmd === 'e') {
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    console.log(`🔒 Encrypted: ${encrypted}`);
  } else if (cmd === 'decrypt' || cmd === 'd') {
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(text, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    console.log(`🔓 Decrypted: ${decrypted}`);
  } else {
    console.log('❌ Use encrypt or decrypt');
  }
} catch (e) {
  console.log('❌ Error: ' + e.message);
}
