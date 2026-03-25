//        ARRAYS


const myArr = [1,2,3,4,5,6,true,"vishal"];
console.log(myArr);
// console.log(myArr[0]);
// console.log(myArr[6]);

// const myHeros = ["shaktiman","doremon","shinchan","ninja hattori"];
// console.log(myHeros);
// console.log(myHeros[0]);
// console.log(myHeros[2]);


// const myArr2 = new Array(1,2,3,4,5,6,true,"vishal");
// console.log(myArr2);
// console.log(myArr2[0]);
// console.log(myArr2[7]);

// ARRAY METHODS

// myArr.push("new value");
// console.log(myArr);

// myArr.pop();
// console.log(myArr);

// myArr.unshift("new value");
// console.log(myArr);


// const newArr = myArr.join();
// console.log(newArr);

const myn1 = myArr.slice(1,3);
console.log(myn1);
console.log("B ",myArr);


const myn2 = myArr.splice(1,3); // --> manipulate krta h original array ko 
console.log(myn2);
console.log("A ",myArr);

// 838747