"use client";

import { useEffect, useState } from 'react';
import { useAuthStore, useStore } from '@/store'; // useStore might need update or fetch locally
import { useRouter } from 'next/navigation';
import { getWatchlist } from '@/lib/firestore';
import { MovieCard } from '@/components/features/MovieCard';
import { Button } from '@/components/ui/Button';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

export default function ProfilePage() {
    const { user, loading } = useAuthStore();
    const [watchlist, setWatchlist] = useState([]);
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (user) {
            const fetchList = async () => {
                const list = await getWatchlist(user.uid);
                setWatchlist(list);
            };
            fetchList();
        }
    }, [user]);

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/');
    };

    if (loading || !user) {
        return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
    }

    return (
        <div className="container mx-auto px-4 py-12 min-h-screen space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-gray-800 pb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">My Profile</h1>
                    <p className="text-gray-400 mt-2">{user.email}</p>
                </div>
                <Button variant="outline" onClick={handleLogout} className="text-red-500 hover:bg-red-950/20 border-red-900">
                    Sign Out
                </Button>
            </div>

            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">My Watchlist</h2>
                {watchlist.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {watchlist.map(movie => (
                            <div key={movie.id} className="relative group">
                                <MovieCard movie={movie} />
                                {/* Could add remove button here */}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">Your watchlist is empty.</p>
                )}
            </div>
        </div>
    );
}
