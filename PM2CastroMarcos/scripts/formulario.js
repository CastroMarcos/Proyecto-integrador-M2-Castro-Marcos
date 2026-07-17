const URL = "http://localhost:3000/movies";
const form = document.getElementById("form")
const buttonresetManual = document.getElementById("resetManual")
const buttonsendManual = document.getElementById("sendManual")

const title_input = document.getElementById("title")
const year_input = document.getElementById("year")
const director_input = document.getElementById("director")
const duration_input = document.getElementById("duration")
const genre_input = document.getElementById("genre")
const rate_input = document.getElementById("rate")
const poster_input = document.getElementById("poster")


const sendData = (event) => {
    event.preventDefault();

    const data = { 
        title: title_input.value, 
        year: year_input.value, 
        director: director_input.value,  
        duration: duration_input.value,  
        genre: genre_input.value, 
        rate: rate_input.value,  
        poster: poster_input.value, 
    }

    console.log('quien es data', data);

    fetch (URL, {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json"
            },
        });  
};

const clearForm = () => {
        title_input.value = "" 
        year_input.value = "" 
        director_input.value = ""  
        duration_input.value = ""  
        genre_input.value = "" 
        rate_input.value = ""  
        poster_input.value = ""
}

buttonresetManual.addEventListener("click", clearForm);
form.addEventListener("submit", sendData);
buttonsendManual.addEventListener("click", sendData)

