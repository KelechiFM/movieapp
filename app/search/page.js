import { searchMovies } from '@/lib/tmdb';
import { MovieCard } from '@/components/features/MovieCard';

export const metadata = {
    title: 'Search Results - MovieApp',
};

export default async function SearchPage({ searchParams }) {
    const { query } = await searchParams;
    const results = query ? await searchMovies(query) : [];

    return (
        <div className="container mx-auto px-4 md:px-6 py-8 min-h-screen">
            <h1 className="text-2xl font-bold text-white mb-8">
                {query ? `Search Results for "${query}"` : 'Search Movies'}
            </h1>

            {results.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {results.map((movie) => (
                        movie.poster_path && (
                            <div key={movie.id} className="flex justify-center">
                                <MovieCard movie={movie} />
                            </div>
                        )
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-400 py-20">
                    {query ? 'No movies found.' : 'Start typing to search.'}
                </div>
            )}
        </div>
    );
}
