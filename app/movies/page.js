import { fetchByGenre, fetchGenres } from '@/lib/tmdb';
import { MovieGrid } from '@/components/features/MovieGrid';

export const metadata = {
    title: 'Explore Movies - MovieApp',
    description: 'Explore a vast collection of movies.',
};

export default async function MoviesPage() {
    // For "Movies" page, we can show a mix or just general popular ones.
    // Let's fetch Action and Adventure for now as a "Explore" set
    const [action, adventure, sciFi, genres] = await Promise.all([
        fetchByGenre(28), // Action
        fetchByGenre(12), // Adventure
        fetchByGenre(878), // Sci-Fi
        fetchGenres(),
    ]);

    const allMovies = [...action, ...adventure, ...sciFi];
    const uniqueMovies = Array.from(new Map(allMovies.map(m => [m.id, m])).values());

    return (
        <div className="min-h-screen pt-20 pb-10">
            <MovieGrid title="Explore Movies" movies={uniqueMovies} genres={genres} />
        </div>
    );
}
