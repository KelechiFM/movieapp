import { create } from 'zustand';

export const useStore = create((set) => ({
    trendingMovies: [],
    setTrendingMovies: (movies) => set({ trendingMovies: movies }),

    genres: [],
    setGenres: (genres) => set({ genres }),

    watchlist: [],
    addToWatchlist: (movie) => set((state) => ({ watchlist: [...state.watchlist, movie] })),
    removeFromWatchlist: (movieId) => set((state) => ({
        watchlist: state.watchlist.filter((m) => m.id !== movieId)
    })),
}));

export const useAuthStore = create((set) => ({
    user: null,
    setUser: (user) => set({ user }),
    loading: true,
    setLoading: (loading) => set({ loading }),
}));
