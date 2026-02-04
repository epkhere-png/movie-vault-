const API_KEY = "d524abce";

// ---------------- MOVIE SEARCH ----------------
async function searchMovie() {
  const query = document.getElementById("searchInput").value;
  const results = document.getElementById("results");

  if (!query) return;

  results.innerHTML = "🔄 Searching...";

  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
  );
  const data = await res.json();

  results.innerHTML = "";

  if (!data.Search) {
    results.innerHTML = "❌ No results found";
    return;
  }

  for (const movie of data.Search) {
    const details = await getMovieDetails(movie.imdbID);

    const div = document.createElement("div");
    div.className = "movie";

    div.innerHTML = `
      <img src="${movie.Poster}" width="120">
      <div>
        <h3>${movie.Title} (${movie.Year})</h3>
        <p><strong>Director:</strong> ${details.Director || "N/A"}</p>

        <button onclick='addToList(${JSON.stringify(movie)}, "watched")'>
          ✅ Watched
        </button>

        <button onclick='addToList(${JSON.stringify(movie)}, "towatch")'>
          ⏳ To Watch
        </button>

        <br><br>
        <a href="https://www.imdb.com/title/${movie.imdbID}" target="_blank">IMDb</a> |
        <a href="https://en.wikipedia.org/wiki/${movie.Title}" target="_blank">Wikipedia</a> |
        <a href="https://www.rottentomatoes.com/search?search=${movie.Title}" target="_blank">Rotten Tomatoes</a>
      </div>
    `;

    results.appendChild(div);
  }
}

// -------- MOVIE DETAILS (DIRECTOR) --------
async function getMovieDetails(imdbID) {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`
  );
  return await res.json();
}

// ---------------- PERSONAL LIST ----------------
function addToList(movie, status) {
  const list = JSON.parse(localStorage.getItem("myMovies") || "[]");

  movie.status = status;

  list.push(movie);
  localStorage.setItem("myMovies", JSON.stringify(list));
  loadList();
}

function loadList() {
  const list = JSON.parse(localStorage.getItem("myMovies") || "[]");

  const watched = document.getElementById("watchedList");
  const toWatch = document.getElementById("toWatchList");

  watched.innerHTML = "";
  toWatch.innerHTML = "";

  list.forEach(m => {
    const li = document.createElement("li");
    li.textContent = `${m.Title} (${m.Year})`;

    if (m.status === "watched") {
      watched.appendChild(li);
    } else {
      toWatch.appendChild(li);
    }
  });
}

// Load on page start
loadList();
