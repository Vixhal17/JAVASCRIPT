// form selecting

const form = document.querySelector('form');

// this usecase will give you empty
//const height = parseInt(document.querySelector('#height').value);


form.addEventListener('submit', (e) => {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');


  if(height === '' || weight === '' || height < 0|| weight < 0 || isNaN(height) || isNaN(weight)){
    alert('Please enter a valid height and weight');
  }

  const BMI = (weight / ((height * height) / 10000)).toFixed(2);
  results.innerHTML = `<h2>Your BMI is ${BMI}</h2>`;

  if (BMI < 18.5) {
    results.innerHTML += `<p>You are underweight</p>`;
  } else if (BMI >= 18.5 && BMI < 24.9) {
    results.innerHTML += `<p>You are normal weight</p>`;
  } else if (BMI >= 25 && BMI < 29.9) {
    results.innerHTML += `<p>You are overweight</p>`;
  } else {
    results.innerHTML += `<p>You are obese</p>`;
  }



});