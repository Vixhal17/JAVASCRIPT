// Immediately Invoked Function Expression (IIFE)

// An IIFE is a function that is defined and immediately executed. It is often used to create a new scope and avoid polluting the global namespace.

(function(){
  // this is named IIFE
  console.log(`DB CONNECTED`);
  
})();

( (name) => {
  console.log(`DB CONNECTED ${name}`);
} )('Vishal');


