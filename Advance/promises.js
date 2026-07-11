// FIRST

// const promiseOne = new Promise(function(resolve,reject){
//   //Do async task
//   // DB calls, cryptography,network

//   setTimeout(() =>{
//     console.log('Async Task is completed');
//     resolve();
//   },1000);
// });




// SECOND

// promiseOne.then(function(){
//   console.log('Promise recieved');
// });

// new Promise(function(resolve,reject){
//   setTimeout(function(){
//     console.log("Async task 2");
//     resolve();
//   },1500);
// }).then(function(){
//   console.log("Taks 2 resolved");
  
// })




// THIRD

// const thirdPromise = new Promise(function(resolve,reject){
//   setTimeout(function(){
//     resolve({username: "VISHAL",
//       email: "vishal@122.com"
//     })
//   },2000)
// })

// thirdPromise.then(function(user){
//   console.log(user.username);
//   console.log(user.email);
// });




// FOURTH

// const promiseFour = new Promise(function(resolve,reject){
//   setTimeout(function(){
//     let error = false;
//     if(!error){
//       resolve({username:"Vishal",password:"1234"});
//     }
//     else{
//       reject('ERROR: Something went wrong');
//     }
//   },2500);
// });

// promiseFour
// .then((user) =>{
//   console.log(user);
//   return user.username;
// })
// .then((username)=>{
//   console.log(username);
// })
// .catch(function(error){
//   console.log(error);  
// })
// .finally(()=>{
//   console.log('The promise is either resolved or rejected');
  
// })


// Fifth

// const promiseFive = new Promise(function(resolve,reject){
//   setTimeout(function(){
//     let error = true;
//     if(!error){
//       resolve({username:"JAVASCRIPT",password:"1234"});
//     }
//     else{
//       reject('ERROR: Something inside JS went wrong');
//     }
//   },2500);
// });

// async function consumePromiseFive() {
//   try {
//     const response = await promiseFive
//     console.log(response);
//   } catch (error) {
//     console.log(error);
    
//   }
// }

// consumePromiseFive()



// async function getAllUsers() {
//   try {
//     const response = await fetch('https://jsonplaceholder.typicode.com/users')
    
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log('ERROR: ',error);
    
//   }
  
// }

// getAllUsers()


//Same above with then and catch
// Fetch
fetch('https://jsonplaceholder.typicode.com/users').then((res)=>{
  return res.json();
})
.then(function(data){        //thenables
  console.log(data);
  
})
.catch((error)=>{
  console.log('ERROR: ',error);
  
})