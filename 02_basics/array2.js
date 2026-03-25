// function

const marvelHeroes = ["thor", "ironman", "hulk", "captain america"];

const dcHeroes = ["superman", "batman", "wonder woman", "flash"];

// marvelHeroes.push(dcHeroes);

const newArr = marvelHeroes.concat(dcHeroes); 

// SPREAD OPRATOR
const allHeros = [...marvelHeroes,...dcHeroes];

//flat opr
const another_arr = [1,2,3,[4,5,6],7,8,[2,4,[8,9,10,[2,4]]]];
const flat_arr = another_arr.flat(Infinity);

// console.log(marvelHeroes);
//console.log(newArr);
// console.log(allHeros);

//console.log(flat_arr);





// console.log(Array.isArray("Hitesh"));

// console.log(Array.from("Hitesh"));

// console.log(Array.from({name: "Hitesh"}));// interesting caseee

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1,score2,score3));
