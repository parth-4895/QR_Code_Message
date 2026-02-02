const express = require('express');


class GunHelper{
  constructor(gun){
    this.gun = gun;
    this.defaulttimeout = 500;

  }

  save(key, message, collection){
      return new Promise((resolve, reject)=>{
        this.gun.get(collection).get(key).put(message,ack=>{
          ack.err?reject(ack.err):resolve(key);
        });
    });
  }

  fetch(collection, key){
    return new Promise((resolve,reject)=>{
      const items=[];
      let done = false
      //Remember here we are first using the easier version using SetTime function. But this can backfire when the number of items are huge and needs to be corrected after surely.
      this.gun.get(collection).map().once((data,key)=>{
        if(data && !done)
        items.push({id:key, ...data});
      });
      setTimeout(()=>{
        done=true;
        resolve(items)
      },500);
    });
  }
}

module.exports = GunHelper;
console.log('=== Exporting from gunModel.js:', typeof module.exports);
console.log('=== Is it a function?', typeof module.exports === 'function');