const searchForm = document.querySelector('form')
const movieContainer = document.querySelector('.movie-container')
const inputBox = document.querySelector('.input')

//funct to fetch movie details
const getMovieInfo = async(movie)=>{
    try{
    const apiKey = "a9701b83"
    const url = `http://www.omdbapi.com/?apikey=${apiKey}&t=${movie}`
    
    const res = await fetch(url)

    if(!res.ok){
        throw new Error("Unable to fetch movie data")
    }
    const data = await res.json();

    showMovieData(data);
    }
    catch(error){
        showErrorMessage("No movie found!!!");
    }
}


const showMovieData = (data)=>{
    movieContainer.innerHTML = "";
    movieContainer.classList.remove('noBackground');
    //use Destructuring Assignmen t to extract prop from data object
  const {Title,imdbRating,Genre,Released,Runtime,Actors,Plot,Poster} = data ;

  const movieElement = document.createElement('div');
  movieElement.classList.add('movie-info')
  movieElement.innerHTML = `<h2>${Title}</h2>
  <p><strong>Rating:&#11088;</strong>${imdbRating}</p>`;

  const movieGenreElement = document.createElement('div');
  movieGenreElement.classList.add('movie-genre');

  Genre.split(",").forEach(ele=>{
    const p =document.createElement('p');
    p.innerText = ele;
    movieGenreElement.appendChild(p) 
  })

  movieElement.appendChild(movieGenreElement)

  movieElement.innerHTML += `<p><strong>Released Date:</strong>${Released}</p>
                            <p><strong>Runtime:</strong>${Runtime}</p>
                            <p><strong>Cast:</strong>${Actors}</p>
                            <p><strong>Plot:</strong>${Plot}</p>`;

 //Creating a div for movie poster
 const moviePosterElement = document.createElement('div')
 moviePosterElement.classList.add('movie-poster')
 moviePosterElement.innerHTML = `<img src="${Poster}"/>`
 movieContainer.appendChild(moviePosterElement)
 movieContainer.appendChild(movieElement)
}
 
//to show error message
const showErrorMessage = (message)=>{
    movieContainer.innerHTML = `<h2>${message}</h2>`
    movieContainer.classList.add('noBackground');
}

const handleFormSubmission = (e)=>{
    e.preventDefault()
}
//Adding event lsitener
searchForm.addEventListener('submit',(e)=>{
    e.preventDefault()
    const movieName = inputBox.value.trim();
    if(movieName !=''){
        showErrorMessage("Fetching Movie Info")
        getMovieInfo(movieName);
    }
    else{
        showErrorMessage("Enter movie name to get movie info")
    }
})