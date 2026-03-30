// singleton

//object literals

//Object.create(null);


const mySym = Symbol("key1");

const user = {
  name:'Vishal',
  age: 30,
  location: 'India',
  [mySym]:'myValue'
}

// console.log(user.name);
// console.log(user.age);
// console.log(user.location);

// console.log(user['name']);
// console.log(user['age']);
// console.log(user['location']);



//console.log(user[mySym]);


//overwrite
user.name = 'Rahul';
//console.log(user.name);

user.greeting = function(){
  console.log(`hello user , ${this.name}`);
  
}
user.greeting();
//console.log(user.greeting());


