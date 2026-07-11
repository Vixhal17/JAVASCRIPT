// JAVASCRIPT Prototypal level

let myHeros = ["thor","Hulk"]

let heroPower = {
  thor:"Hammer",
  hulk:"Transform",

  getHulkPower: function(){
    console.log(`Hulk power is ${this.hulk}`);
  }
}

Object.prototype.vishal = function(){
  console.log('Vishal is Present');
  
}

// heroPower.vishal();
myHeros.vishal();