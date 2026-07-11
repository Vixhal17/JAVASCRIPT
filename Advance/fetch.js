fetch('https://jsonplaceholder.typicode.com/users')
.then((res)=>{
  return res.json();
})
.then(function(data){        //thenables
  console.log(data);
  
})
.catch((error)=>{
  console.log('ERROR: ',error);
  
})