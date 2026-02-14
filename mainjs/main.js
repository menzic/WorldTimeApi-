//Get a dog photo from the dog.ceo api and place the photo in the DOM

document.querySelector('button').addEventListener('click', getFetch);




function getFetch(){
  fetch('http://worldtimeapi.org/api/timezone/America/Argentina/Salta')
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data)
      document.querySelector('h4').textContent = data.timezone;
      document.querySelector('h5').textContent = data.datetime;
      document.querySelector('h3').textContent = data.day_of_week;
    })
    
    .catch(err => {
        console.log(`error ${err}`)
    });
}

