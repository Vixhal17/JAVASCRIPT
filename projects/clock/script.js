function time(){
  const currentTime = new Date();
  const actualTime = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`
  document.getElementById('time').innerText = actualTime
  
}


let setTime = setInterval(time, 10);

document.getElementById('stop').addEventListener('click',()=>{
  clearInterval(setTime);
  setTime = null;
})














// function showTime(){
//   const currentTime = new Date();
//   const time = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`

//   document.getElementById('time').innerText = time;
  
// }

// let currentTime = setInterval(showTime,10);

// document.getElementById('stop').addEventListener('click',
//   function(){
//     clearInterval(currentTime);
//     currentTime = null;
//   }
// )