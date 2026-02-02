const express = require('express');
const gunHelper = require('../models/gunModel');

exports.getsharemess = (req,res,next)=>{
  console.log('In the Share Message page through GET');
  res.json({status: 'success', message: 'Please provide message and password to generate QR code'});
}

function joinURL(collection){
  const data= {collectionName: collection};
    const encoded = Buffer.from(JSON.stringify(data)).toString('base64');
    console.log('== This is the joinURL function ==')
    console.log("Encoded:",encoded);
    //return `https://gun-manhattan.herokuapp.com/gun/join#${encoded}`;
    console.log(`${req.protocol}://${req.get('host')}/user/join#${encoded}`);
    return `${req.protocol}://${req.get('host')}/api/getqr#${encoded}`;
}

exports.postgenerateqr = (req,res,next)=>{ // This page will generate the QR Code
  console.log('In the Generate QR page by POST');
  console.log('Request Body: ', req.body);
  const message = req.body.message;
  const password = req.body.password;
  const collection = Date.now().toString();
  const url = joinURL(collection);

  //Creating a room
  const gun = global.gun;
  gun.get(password).get('messages').get(collection).set({message});// Work on it to set collection so that it can vary and a chat app is created.

  console.log('Message:', message);
  console.log('Password: ', password);

  res.json({url: url});
  
}

// RECEIVER FUNCTIONS

exports.verifyjoin = (req,res,next)=>{
  //Take the password from the user and verify it. Then establish the connection. 
  //Also take the collection name from the URL fragment and pass it on to the message display page where the password will be checked and the connection will be made.

  console.log('In the Verify Join page through GET');
  //How to pass on the fragment of the URL to the server? It is not sent to the server by default. We need to use JavaScript on the client side to extract it and send it to the server along with the password.
  res.send('<h1>welcome</h1>');
  
  
}

exports.postverifyjoin = (req,res,next)=>{
  console.log('Passing the Verify Join page through POST');
  const password = req.body.password;
  const collection = req.body.collection;
  console.log('Password:', password);
  console.log('Collection:', collection);
  const gun = global.gun;
  try{
    gun.get(password).get('messages').get(collection).once(data=>{
      if(data){
        console.log('Data found:', data);
        res.json({status: 'success', message: 'Password verified', data: data});
      }else{
        console.log('No data found for the given password and collection');
        res.json({status: 'fail', message: 'Invalid password or collection'});
      }
    })
  }
  catch(err){
    res.json({status: 'error', message: 'An error occurred', error: err.message});
  }
}

console.log('=== Exporting from qrcontroller.js:', typeof module.exports);
console.log('These are the exports: ', module.exports);