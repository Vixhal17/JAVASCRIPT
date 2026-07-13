// const students = ["a","b","c","d"];

// const myArray = [1,2,"A",true]
// myArray.push({name:"Vishal"})
// students.push("Alex");
// myArray.pop()

// students.reverse();


// console.log(students);
// console.log(myArray);

//high order myArray
const students = ["a","b","c","d"];

function print(n){
  console.log(n);
}

//students.forEach(print);
//students.forEach(val=>console.log(val));

// students.map(val => console.log(val)
// )

//console.log(students);



// const arr = [1,2,3,4,5,6,7]
// const newArr = []

// arr.forEach(num => newArr.push(num*2))

// let arr2 = arr.map(val => { 
//   return (val*2)
// });


// console.log(newArr);
// console.log(arr2);



const arr = [1,2,3,4,5,6,7]

// let ans = arr.find(num => num === 4)
// let newA = arr.filter(num=> num % 2 == 0)
// console.log(ans);
// console.log(newA);


//slice
let newArr = arr.slice(1,5);
console.log(newArr);

// splice 
let arr2 = arr.splice(1,4);
console.log(arr);
console.log(arr2);

