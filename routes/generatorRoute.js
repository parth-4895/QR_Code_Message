const express = require('express');

const qrcontroller = require('../controllers/qrcontroller');

console.log('=== In generatorRoute.js, qrcontroller:', qrcontroller);

const QRRouter = express.Router();
QRRouter.get('/qrshare', qrcontroller.getsharemess);
QRRouter.post('/scanqr', qrcontroller.postgenerateqr);
QRRouter.get('/getqr', qrcontroller.verifyjoin);
QRRouter.post('/chatapp', qrcontroller.postverifyjoin);

module.exports = QRRouter;

console.log('=== Exporting from generatorRoute.js:', typeof module.exports);
console.log('These are the exports: ', module.exports);