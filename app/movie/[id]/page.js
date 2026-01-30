import Image from 'next/image';
import { fetchMovieDetails } from '@/lib/tmdb';
import { IMAGE_BASE_URL_ORIGINAL, IMAGE_BASE_URL_W500 } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { CastRow } from '@/components/features/CastRow';
import { MovieRow } from '@/components/features/MovieRow';
import { WatchlistButton } from '@/components/features/WatchlistButton';
import { Play, Star, Calendar, Clock, Globe } from 'lucide-react';

export async function generateMetadata({ params }) {
    const { id } = await params;
    try {
        const movie = await fetchMovieDetails(id);
        return {
            title: `${movie.title} - MovieApp`,
            description: movie.overview,
        }
    } catch (e) {
        return { title: 'Movie Not Found' }
    }
}

export default async function MoviePage({ params }) {
    const { id } = await params;
    let movie;
    try {
        movie = await fetchMovieDetails(id);
    } catch (error) {
        return <div className="p-20 text-center text-white">Movie not found</div>;
    }

    const trailer = movie.videos?.results?.find(
        (vid) => vid.type === 'Trailer' && vid.site === 'YouTube'
    ) || movie.videos?.results?.[0];

    const formatRuntime = (mins) => {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        return `${h}h ${m}m`;
    };

    return (
        <div className="min-h-screen pb-10">
            {/* Backdrop Hero */}
            <div className="relative h-[60vh] md:h-[70vh] w-full">
                <Image
                    src={`${IMAGE_BASE_URL_ORIGINAL}${movie.backdrop_path}`}
                    alt={movie.title}
                    fill
                    className="object-cover opacity-50"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full px-4 md:px-12 pb-12 flex flex-col md:flex-row gap-8 items-end">
                    {/* Poster - hidden on mobile small, visible slightly? */}
                    <div className="hidden md:block relative h-[400px] w-[270px] rounded-lg overflow-hidden shadow-2xl border border-white/10 shrink-0">
                        <Image
                            src={`${IMAGE_BASE_URL_W500}${movie.poster_path}`}
                            alt={movie.title}
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="flex flex-col gap-4 flex-1">
                        <h1 className="text-4xl md:text-6xl font-bold text-white">{movie.title}</h1>

                        <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-300">
                            <span className="flex items-center gap-1"><Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> {movie.vote_average.toFixed(1)}</span>
                            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {movie.release_date.split('-')[0]}</span>
                            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {formatRuntime(movie.runtime)}</span>
                            {movie.runtime > 0 && <span className="px-2 py-0.5 border border-gray-600 rounded text-xs">{movie.status}</span>}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {movie.genres.map(g => (
                                <span key={g.id} className="px-3 py-1 bg-white/10 rounded-full text-xs md:text-sm hover:bg-white/20 transition-colors">
                                    {g.name}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-4 mt-2">
                            {/* Trailer Button (scrolls to trailer or opens modal - for now just plays in section) */}
                            {trailer && (
                                <a href="#trailer">
                                    <Button className="gap-2 bg-primary hover:bg-red-700 text-white border-none">
                                        <Play className="h-4 w-4 fill-white" /> Watch Trailer
                                    </Button>
                                </a>
                            )}
                            <WatchlistButton movie={movie} />
                        </div>

                        <div className="max-w-3xl">
                            <h3 className="text-lg font-semibold text-white mb-2">Overview</h3>
                            <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-12 space-y-12">
                {/* Cast Section */}
                <CastRow cast={movie.credits?.cast} />

                {/* Trailer Section */}
                {trailer && (
                    <div id="trailer" className="space-y-4">
                        <h2 className="text-2xl font-bold text-white border-l-4 border-primary pl-4">Official Trailer</h2>
                        <div className="relative aspect-video w-full max-w-5xl mx-auto overflow-hidden rounded-xl border border-white/10 bg-black">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${trailer.key}`}
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="absolute inset-0"
                            ></iframe>
                        </div>
                    </div>
                )}

                {/* Recommendations */}
                {movie.recommendations?.results?.length > 0 && (
                    <MovieRow title="More Like This" movies={movie.recommendations.results} />
                )}
            </div>
        </div>
    );
}
