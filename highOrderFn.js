// HIGH ORDER FUNCTION  -->  A FUNCTION TAKING FUNCTION AS ITS ARGUMENT

function add(a,b,cb){
  let res = a+b;
  cb(res);
}

// add(2,4,function(val){
//   console.log(val); 
// })

add(2,5,val => console.log(val))