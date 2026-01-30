import Image from 'next/image';
import Link from 'next/link';
import { IMAGE_BASE_URL_W500 } from '@/lib/constants';
import { Star } from 'lucide-react';

export function MovieCard({ movie, genres }) {
    if (!movie.poster_path) return null;

    return (
        <Link href={`/movie/${movie.id}`}>
            <div className="group relative h-[300px] w-[200px] min-w-[200px] cursor-pointer overflow-hidden rounded-md bg-card transition-transform hover:scale-105">
                <Image
                    src={`${IMAGE_BASE_URL_W500}${movie.poster_path}`}
                    alt={movie.title || movie.name}
                    fill
                    className="object-cover transition-opacity group-hover:opacity-80"
                    sizes="200px"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                    <h3 className="text-sm font-bold text-white line-clamp-2">{movie.title || movie.name}</h3>
                    <div className="flex flex-col gap-1 mt-1">
                        <div className="flex items-center justify-between text-xs text-gray-300">
                            <span>{movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}</span>
                            <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                <span className="text-green-400 font-semibold">{movie.vote_average?.toFixed(1)}</span>
                            </div>
                        </div>
                        <p className="text-[10px] text-gray-400 line-clamp-1">
                            {movie.genre_ids?.map(id => genres?.find(g => g.id === id)?.name).filter(Boolean).slice(0, 2).join(' • ')}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    );
}
