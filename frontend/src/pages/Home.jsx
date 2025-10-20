import MovieCard from "../components/MovieCard";

function Home() {
  const movies = [
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi",
      release_date: "2010",
      url: "https://example.com/inception.jpg",
    },
    {
      id: 2,
      title: "The Godfather",
      genre: "Crime",
      release_date: "1972",
      url: "https://example.com/godfather.jpg",
    },
    {
      id: 3,
      title: "Pulp Fiction",
      genre: "Drama",
      release_date: "1994",
      url: "https://example.com/pulpfiction.jpg",
    },
    {
      id: 4,
      title: "The Dark Knight",
      genre: "Action",
      release_date: "2008",
      url: "https://example.com/darkknight.jpg",
    },
    {
      id: 5,
      title: "Forrest Gump",
      genre: "Romance",
      release_date: "1994",
      url: "https://example.com/forrestgump.jpg",
    },
    {
      id: 6,
      title: "The Matrix",
      genre: "Sci-Fi",
      release_date: "1999",
      url: "https://example.com/matrix.jpg",
    },
    {
      id: 7,
      title: "Fight Club",
      genre: "Drama",
      release_date: "1999",
      url: "https://example.com/fightclub.jpg",
    },
    {
      id: 8,
      title: "Interstellar",
      genre: "Sci-Fi",
      release_date: "2014",
      url: "https://example.com/interstellar.jpg",
    },
    {
      id: 9,
      title: "The Shawshank Redemption",
      genre: "Drama",
      release_date: "1994",
      url: "https://example.com/shawshank.jpg",
    },
    {
      id: 10,
      title: "Gladiator",
      genre: "Action",
      release_date: "2000",
      url: "https://example.com/gladiator.jpg",
    },
  ];

  const handleSearch = () => {};

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
        ></input>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
