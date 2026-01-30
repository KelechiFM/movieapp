"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store';
import { addToWatchlist, removeFromWatchlist, checkInWatchlist } from '@/lib/firestore';
import { Plus, Check, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function WatchlistButton({ movie }) {
    const { user } = useAuthStore();
    const [isInWatchlist, setIsInWatchlist] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (user && movie) {
            checkInWatchlist(user.uid, movie.id).then(setIsInWatchlist);
        }
    }, [user, movie]);

    const handleToggle = async () => {
        if (!user) {
            router.push('/login');
            return;
        }

        setLoading(true);
        try {
            if (isInWatchlist) {
                await removeFromWatchlist(user.uid, movie.id);
                setIsInWatchlist(false);
            } else {
                await addToWatchlist(user.uid, movie);
                setIsInWatchlist(true);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            variant="outline"
            className={`gap-2 ${isInWatchlist ? 'border-green-500 text-green-500 hover:bg-green-500/10' : ''}`}
            onClick={handleToggle}
            disabled={loading}
        >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                isInWatchlist ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />
            )}
            {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
        </Button>
    );
}
