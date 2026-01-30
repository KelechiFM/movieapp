import axios from 'axios';

const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdbClient = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: TMDB_API_KEY,
        language: 'en-US',
    },
});

export const fetchTrending = async (mediaType = 'movie', timeWindow = 'week') => {
    const { data } = await tmdbClient.get(`/trending/${mediaType}/${timeWindow}`);
    return data.results;
};

export const fetchTopRated = async () => {
    const { data } = await tmdbClient.get('/movie/top_rated');
    return data.results;
};

export const fetchNowPlaying = async () => {
    const { data } = await tmdbClient.get('/movie/now_playing');
    return data.results;
};

export const fetchGenres = async () => {
    const { data } = await tmdbClient.get('/genre/movie/list');
    return data.genres;
};

export const fetchMovieDetails = async (id) => {
    const { data } = await tmdbClient.get(`/movie/${id}?append_to_response=credits,videos,recommendations,images`);
    return data;
};

export const searchMovies = async (query) => {
    const { data } = await tmdbClient.get(`/search/movie`, {
        params: { query }
    });
    return data.results;
};

export const fetchByGenre = async (genreId) => {
    const { data } = await tmdbClient.get('/discover/movie', {
        params: { with_genres: genreId }
    });
    return data.results;
};

export default tmdbClient;
