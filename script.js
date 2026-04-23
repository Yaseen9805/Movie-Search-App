let searchInput=document.getElementById("searchInput")
let searchBtn=document.getElementById("searchBtn")

let moviesContainer=document.getElementById("moviesContainer")
let movies=JSON.parse(localStorage.getItem("movies"))||[]

let closebtn=document.querySelector(".close-btn")

let moviemodal=document.getElementById("movieModal")
let modalbody=document.getElementById("modalBody")

function fetchData(){
    let query=searchInput.value
    if(query=="")return
    fetch(``) 
    .then((res)=>res.json())
    .then((data)=>{
        movies=[]
        data.Search?.forEach((item)=>{
        let movie={
            title:item.Title,
            year:item.Year,
            imdbID:item.imdbID,
            poster:item.Poster
        }

        movies.push(movie)
    })
    localStorage.setItem("movies",JSON.stringify(movies))
    console.log(movies)
    renderData()
})
    .catch((err)=>console.log(err))
}

function renderData(){
    moviesContainer.innerHTML=''
    movies.forEach((val)=>{
        moviesContainer.innerHTML+=`<div class="movie-card" id="${val.imdbID}">
    <img src="${val.poster}" alt="movie poster">
    <div class="movie-info">
        <h3>${val.title}</h3>
        <p>${val.year}</p>
    </div>
</div>
    `
    })
}
searchBtn.addEventListener("click",fetchData)
moviesContainer.addEventListener("click",(e)=>{
    let id=e.target.closest(".movie-card")?.id
    if(!id)return
    moviemodal.style.display="block"
    fetch(``)
    .then((res)=>res.json())
    .then((data)=>{
        modalbody.innerHTML=``
        modalbody.innerHTML=`
        <img src="${data.Poster}" alt="movie poster">
            <div class="modal-info">
                <h2>${data.Title}</h2>
                <p class="year">${data.Year}</p>
                <p class="genre">${data.Genre}</p>
                <p class="rating">${data.imdbRating}</p>
                <p class="plot">${data.Plot}</p>
                <p class="actors">${data.Actors}</p>
                <p class="director">${data.Director}</p>
            </div>
    `
    })
    
})

closebtn.addEventListener("click",()=>{
    moviemodal.style.display="none"
})




