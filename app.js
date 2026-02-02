const express = require('express');
const app = express();
const Gun = require('gun');

const QRRouter = require('./routes/generatorRoute');

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use('/api', QRRouter);

const server = app.listen(5000, ()=>{
  console.log('Server is running on port 5000');
  
})
const gun = Gun({
    web: server,
    file: 'data/gun',
    peers: ['https://gun-manhattan.herokuapp.com/gun']
  });

  global.gun = gun;
  console.log('Gun Initialised');
  console.log('✅ Gun Initialised');
  console.log('✅ GunHelper:', global.gunHelper ? 'EXISTS' : 'UNDEFINED');  
