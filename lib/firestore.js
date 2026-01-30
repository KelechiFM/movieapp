import { db } from './firebase';
import { doc, setDoc, deleteDoc, collection, getDocs, getDoc } from 'firebase/firestore';

export const addToWatchlist = async (userId, movie) => {
    try {
        const movieRef = doc(db, 'users', userId, 'watchlist', movie.id.toString());
        await setDoc(movieRef, {
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            vote_average: movie.vote_average,
            release_date: movie.release_date || '',
            addedAt: new Date().toISOString()
        });
    } catch (error) {
        console.error("Error adding to watchlist:", error);
        throw error;
    }
};

export const removeFromWatchlist = async (userId, movieId) => {
    try {
        await deleteDoc(doc(db, 'users', userId, 'watchlist', movieId.toString()));
    } catch (error) {
        console.error("Error removing from watchlist:", error);
        throw error;
    }
};

export const getWatchlist = async (userId) => {
    try {
        const querySnapshot = await getDocs(collection(db, 'users', userId, 'watchlist'));
        return querySnapshot.docs.map(doc => doc.data());
    } catch (error) {
        console.error("Error fetching watchlist:", error);
        return [];
    }
};

export const checkInWatchlist = async (userId, movieId) => {
    try {
        const docRef = doc(db, 'users', userId, 'watchlist', movieId.toString());
        const docSnap = await getDoc(docRef);
        return docSnap.exists();
    } catch (error) {
        console.error("Error checking watchlist:", error);
        return false;
    }
};
