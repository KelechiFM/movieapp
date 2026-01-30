import { Hero } from '@/components/features/Hero';
import { MovieRow } from '@/components/features/MovieRow';
import { fetchTrending, fetchTopRated, fetchByGenre, fetchNowPlaying, fetchGenres, fetchMovieDetails } from '@/lib/tmdb';

export default async function Home() {
  try {
    const [
      trendingMovies,
      topRatedMovies,
      actionMovies,
      comedyMovies,
      horrorMovies,
      romanceMovies,
      nowPlayingMovies,
      genresList,
    ] = await Promise.all([
      fetchTrending(),
      fetchTopRated(),
      fetchByGenre(28),
      fetchByGenre(35),
      fetchByGenre(27),
      fetchByGenre(10749),
      fetchNowPlaying(),
      fetchGenres(),
    ]);

    const randomHeroMovie = trendingMovies?.[Math.floor(Math.random() * trendingMovies.length)];

    return (
      <div className="flex flex-col gap-8 pb-8">
        <Hero movie={randomHeroMovie} genres={genresList} />

        <div className="-mt-32 relative z-10 pl-4 md:pl-6 space-y-8">
          <MovieRow title="Trending Now" movies={trendingMovies} genres={genresList} />
          <MovieRow title="Top Rated" movies={topRatedMovies} genres={genresList} />
          <MovieRow title="Action Thrillers" movies={actionMovies} genres={genresList} />
          <MovieRow title="Comedies" movies={comedyMovies} genres={genresList} />
          <MovieRow title="Scary Movies" movies={horrorMovies} genres={genresList} />
          <MovieRow title="Romance" movies={romanceMovies} genres={genresList} />
          <MovieRow title="New Releases" movies={nowPlayingMovies} genres={genresList} />
        </div>
      </div>
    );
  } catch (error) {
    console.error("Failed to fetch movies:", error);
    return (
      <div className="flex h-screen items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="text-gray-400">Please check your API configuration.</p>
        </div>
      </div>
    )
  }
}
