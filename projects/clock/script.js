function showTime(){
  const currentTime = new Date();
  const time = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`

  document.getElementById('time').innerText = time;

  //console.log(time);
  
}

let currentTime = setInterval(showTime,1000);

document.getElementById('stop').addEventListener('click',
  function(){
    clearInterval(currentTime);
    currentTime = null;
  }
)