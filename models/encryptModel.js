const express = require('express');
const crypto = require('crypto');

const algorithm = 'aes-256-abc';

class EncryptModel{
  constructor(key,iv){
    this.key = key;
    this.iv = iv;
  }

  encrypt(text){
    let cipher = crypto.createCipheriv(algorithm, this.key, this.iv);
    let encrypted = cipher.update(text);
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    console.log('Encrypted Text:', encrypted.toString('utf8'));
    return encrypted.toString('utf8');
  }

  decrypt(enc_text){
    let decipher = crypto.createDecipheriv(algorithm, this.key , this.iv);
    let decrypted = decipher.update(enc_text);
    decrypted= Buffer.concat([decrypted, decipher.final()]);
    console.log('Decrypted Text: ', decrypted.toString('utf8'));
    return decrypted.toString('utf8');
  }
}

module.exports = EncryptModel;
console.log('=== Exporting from encryptionModel.js:', typeof module.exports);
console.log('=== Is it a function?', typeof module.exports === 'function');