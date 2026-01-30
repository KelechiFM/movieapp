import { fetchTrending, fetchNowPlaying, fetchGenres } from '@/lib/tmdb';
import { MovieGrid } from '@/components/features/MovieGrid';

export const metadata = {
    title: 'New & Popular - MovieApp',
    description: 'Check out the latest and most popular movies.',
};

export default async function NewPopularPage() {
    const [trending, nowPlaying, genres] = await Promise.all([
        fetchTrending(),
        fetchNowPlaying(),
        fetchGenres(),
    ]);

    // Combine and deduplicate
    const allMovies = [...nowPlaying, ...trending];
    const uniqueMovies = Array.from(new Map(allMovies.map(m => [m.id, m])).values());

    return (
        <div className="min-h-screen pt-20 pb-10">
            <MovieGrid title="New & Popular" movies={uniqueMovies} genres={genres} />
        </div>
    );
}
