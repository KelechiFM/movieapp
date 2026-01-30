import { fetchTopRated, fetchGenres } from '@/lib/tmdb';
import { MovieGrid } from '@/components/features/MovieGrid';

export const metadata = {
    title: 'TV Shows - MovieApp',
    description: 'Browse popular TV Shows.',
};

// NOTE: Since we only have movie API functions in tmdb.js currently,
// we will show Top Rated Movies as a placeholder for TV Shows 
// to avoid breaking the build with missing functions.
// TODO: Implement fetchTVShows in lib/tmdb.js

export default async function TVShowsPage() {
    const [movies, genres] = await Promise.all([
        fetchTopRated(),
        fetchGenres(),
    ]);

    return (
        <div className="min-h-screen pt-20 pb-10">
            <MovieGrid title="TV Shows (Movies Placeholder)" movies={movies} genres={genres} />
        </div>
    );
}
