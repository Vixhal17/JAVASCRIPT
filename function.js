// function sayHello() {
//   console.log("Hey Vishal");
// }

// sayHello();

// function mul(a, b) {
//   return a * b;
// }

// let a = mul(1, 2);
// console.log(a);

// //  function addNumber(...numbers){
// //   let sum = 0;

// //   for(let num of numbers){
// //     sum += num;
// //   }

// //   return sum;
// //  }

// //  console.log(addNumber(1,2));
// //  console.log(addNumber(1,2,3));
// //  console.log(addNumber(1,2,3,4));
// //  console.log(addNumber(1,2,3,4,5));
// //  console.log(addNumber(1,2,3,4,5,6));

// function add() {
//   let ans = 0;
//   for (let i = 0; i < arguments.length; i++) {
//     ans += arguments[i];
//   }

//   return ans;
// }

// console.log(add(10, 20, 30));


// ARROW function

const sayHello = ()=>{
  console.log("hello");
  
}

const add = (a,b) => a+b;
// ARGUMENTS NOT AVAILABLE

const addNum = (...num) =>{
  console.log(num);
}
addNum(1,2,3,4,5)

//Hoisting not AVAILABLE

// this keyword
//a rrow function k scope global hota h 