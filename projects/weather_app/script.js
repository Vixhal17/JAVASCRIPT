const btn  = document.querySelector('button')
const input = document.getElementById('city');

const cityName = document.getElementById('city-name');
const cityTime = document.getElementById('city-time');
const cityTemp = document.getElementById('city-temp');

async function getData(cityName){
  const data = await fetch(`http://api.weatherapi.com/v1/current.json?key=2959a67e3f0e4c96ac3200350260807&q=${cityName}&aqi=yes`);

  return await data.json();
}

btn.addEventListener('click',async ()=>{
  const city = input.value;
  const res = await getData(city);
  cityName.innerText = `${res.location.name}, ${res.location.region} - ${res.location.country}`;
  cityTime.innerText = res.location.localtime;
  cityTemp.innerText = res.current.temp_c;
  
});