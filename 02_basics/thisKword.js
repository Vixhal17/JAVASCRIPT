// THIS KEYWORD;


// const user = {
//     name: 'John',
//     price:999,

//     welcomeMessage: function() {
//       console.log(`${this.name}, welcome to website`);
//     }
// }


// function one(){
//   let username = 'John';
//   console.log(this.username);
// }

// one();


// const chai = function(){
//   let name = 'Chai';
//   console.log(this.name);
  
// }

// chai();



////////// ARROW FUNCTION DOES NOT HAVE THIS KEYWORD
const chai = () => {
  let name = 'Chai';
  console.log(this);
}

//chai();

// const addTwo = (a,b) => {
//   return a + b;

// }


// console.log(addTwo(2,3));


// ******** IMPLICIT RETURN IN ARROW FUNCTION *********

const addTwo2 = (a,b) => a + b;
console.log(addTwo2(2,3));
