"use client";

import { MovieCard } from "./MovieCard";

export function MovieGrid({ title, movies, genres }) {
    if (!movies || movies.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
                <p className="text-gray-400">No movies found.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 space-y-6">
            <h1 className="text-3xl font-bold text-white">{title}</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} genres={genres} />
                ))}
            </div>
        </div>
    );
}
