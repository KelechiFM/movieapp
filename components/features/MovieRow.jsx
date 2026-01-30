"use client";

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';

export function MovieRow({ title, movies, genres }) {
    const rowRef = useRef(null);

    const slide = (offset) => {
        if (rowRef.current) {
            rowRef.current.scrollLeft += offset;
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="space-y-2 py-4">
            <h2 className="px-4 md:px-6 text-xl font-bold text-white md:text-2xl">{title}</h2>
            <div className="group relative px-4 md:px-6">
                <button
                    className="absolute left-0 top-0 bottom-0 z-10 hidden h-full w-12 items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100 md:flex hover:bg-black/70"
                    onClick={() => slide(-500)}
                >
                    <ChevronLeft className="h-8 w-8 text-white" />
                </button>
                <div
                    ref={rowRef}
                    className="flex items-center gap-4 overflow-x-scroll scrollbar-hide scroll-smooth py-2"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} genres={genres} />
                    ))}
                </div>
                <button
                    className="absolute right-0 top-0 bottom-0 z-10 hidden h-full w-12 items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100 md:flex hover:bg-black/70"
                    onClick={() => slide(500)}
                >
                    <ChevronRight className="h-8 w-8 text-white" />
                </button>
            </div>
        </div>
    );
}
