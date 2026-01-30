"use client";

import { useState } from 'react';
import Image from 'next/image';
import { IMAGE_BASE_URL_ORIGINAL } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Info, Play } from 'lucide-react';
import Link from 'next/link';
import { TrailerModal } from './TrailerModal';
import { fetchMovieDetails } from '@/lib/tmdb';

export function Hero({ movie, genres }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [trailerKey, setTrailerKey] = useState(null);

    if (!movie) return null;

    const getGenreNames = () => {
        if (!genres) return '';
        return movie.genre_ids?.map(id => genres.find(g => g.id === id)?.name).filter(Boolean).slice(0, 3).join(' • ');
    };

    const handlePlay = async () => {
        try {
            const details = await fetchMovieDetails(movie.id);
            const trailer = details.videos?.results?.find(
                (vid) => vid.type === 'Trailer' && vid.site === 'YouTube'
            ) || details.videos?.results?.[0];

            if (trailer) {
                setTrailerKey(trailer.key);
            }
            setIsModalOpen(true);
        } catch (error) {
            console.error("Failed to fetch trailer:", error);
            setIsModalOpen(true); // Open anyway to show "No trailer" message
        }
    };

    return (
        <>
            <div className="relative h-[65vh] md:h-[80vh] w-full">
                <div className="absolute inset-0">
                    <Image
                        src={`${IMAGE_BASE_URL_ORIGINAL}${movie.backdrop_path}`}
                        alt={movie.title || movie.name}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
                </div>

                <div className="absolute bottom-[20%] left-0 flex w-full flex-col gap-4 px-4 md:px-12 lg:w-1/2">
                    <h1 className="text-3xl font-extrabold text-white md:text-5xl lg:text-6xl drop-shadow-lg">
                        {movie.title || movie.name}
                    </h1>
                    <div className="flex flex-col gap-2">
                        <p className="text-sm font-medium text-green-400">
                            {movie.vote_average?.toFixed(1)} Match • {movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}
                        </p>
                        <p className="text-sm text-gray-300 font-semibold">
                            {getGenreNames()}
                        </p>
                    </div>
                    <p className="line-clamp-3 text-sm text-gray-200 md:text-base drop-shadow-md">
                        {movie.overview}
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            className="gap-2 bg-white text-black hover:bg-gray-200"
                            onClick={handlePlay}
                        >
                            <Play className="h-4 w-4 fill-black" /> Play
                        </Button>
                        <Link href={`/movie/${movie.id}`}>
                            <Button variant="ghost" className="gap-2 bg-gray-500/30 text-white hover:bg-gray-500/50 backdrop-blur-sm">
                                <Info className="h-4 w-4" /> More Info
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            <TrailerModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                trailerKey={trailerKey}
            />
        </>
    );
}
