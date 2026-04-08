// FOR EACH LOOP

//  const coding = ["JavaScript","Python","Java","C++","Ruby","Go"];

//  const value = coding.forEach((lang)=>{
//    console.log(lang);
//  })

//  console.log(value); 


const num = [1,2,3,4,5,6,7,8,9,10];

// num.filter((n)=>{
//   if(n%2===0){
//     console.log(n);
//   }
// })

// const newNum = num.filter((num)=> num > 5);

// console.log(newNum);


// const userBooks = [
//   {title:"Book 1",genre: "Fiction", author:"Author A", year:2020},
//   {title:"Book 2",genre: "Non-Fiction", author:"Author B", year:2018},
//   {title:"Book 3",genre: "Fiction", author:"Author C", year:2021},
//   {title:"Book 4",genre: "Non-Fiction", author:"Author D", year:2019},
//   {title:"Book 5",genre: "Fiction", author:"Author E", year:2022},
//   {title:"Book 6",genre: "Non-Fiction", author:"Author F", year:2017}
// ]

// const user = userBooks.filter( (bk) => bk.genre === "Fiction" );

// console.log(user);

// MAP FUNCTION
//const myNum = [1,2,3,4,5,6,7,8,9,10];
// const newNum = myNum.map((n) => n+10);
// console.log(newNum);


// const newNum = myNum
// .map((n) => n*10)
// .map((n) => n+1);

// console.log(newNum);


// reduce
const myNum = [1,2,3,4];

// const total = myNum.reduce((acc,cur)=>{
//   return acc + cur;
// },0);


const total = myNum.reduce((acc,curr) => acc+curr,0);
console.log(total);