"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { getWatchlist } from '@/lib/firestore';
import { MovieGrid } from '@/components/features/MovieGrid';
import { fetchGenres } from '@/lib/tmdb';

export default function MyListPage() {
    const { user } = useAuth();
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        // Fetch genres once
        fetchGenres().then(setGenres).catch(console.error);
    }, []);

    useEffect(() => {
        if (user) {
            getWatchlist(user.uid)
                .then((data) => {
                    setMovies(data);
                })
                .catch(console.error)
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [user]);

    if (loading) {
        return (
            <div className="min-h-screen pt-20 flex justify-center">
                <div className="animate-spin h-8 w-8 border-4 border-primary rounded-full border-t-transparent"></div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen pt-20 pb-10 text-center text-white">
                <h1 className="text-2xl font-bold mb-4">My List</h1>
                <p>Please log in to view your watchlist.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-20 pb-10">
            <MovieGrid title="My List" movies={movies} genres={genres} />
        </div>
    );
}
