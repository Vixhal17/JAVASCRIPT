// IIFE --> IMMEDIATELY INVOKED FUNCTION EXPRESSION

(function add(a,b){
  console.log(a+b);
})(2,3);


(()=>{
  console.log('hey');
})()

const value = (()=> 100)()
console.log(value);
