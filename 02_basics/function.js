function sayName(){
    console.log("My name is John");
}

// sayName();
// sayName(); // Calling the function to execute the code inside it
// sayName();


// function sum1(num1,num2){
//     console.log(num1 + num2);
// }

// sum1(5,10); // Calling the function with arguments and storing the return value in a variable


// function sum(num1,num2){ // (num1,num2) are parameters
//     return num1 + num2;
// }

// let result = sum(112,10); // (112,10) are arguments
// console.log(result);



function calcPrice(...num){
  return num;
}

console.log(calcPrice(200,300,400));

