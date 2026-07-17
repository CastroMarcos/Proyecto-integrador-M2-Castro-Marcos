const axios = require ('axios')

const renderMovies = require('./renderCards')

console.log('vamos a ver quien es renderMovies', renderMovies);

// const URL = 'https://students-api.up.railway.app/movies';
const URL = "http://localhost:3000/movies";
// const obtenerPeliculas = async () => {
//  const respuesta = await fetch(URL);
//  const peliculas = await respuesta.json();

//  renderMovies(peliculas);
//};

// obtenerPeliculas();

// peticiones con axios 

// async await 


(async () => {
  try {
    const peticion  = await axios (URL);
  renderMovies(peticion.data);

  } catch (error) {
    alert('error en la peticion:', error);
    
  }  
})();


