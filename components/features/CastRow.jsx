import Image from 'next/image';
import { IMAGE_BASE_URL_W500 } from '@/lib/constants';

export function CastRow({ cast }) {
    if (!cast || cast.length === 0) return null;

    return (
        <div className="space-y-2 py-4">
            <h2 className="px-4 md:px-6 text-xl font-bold text-white mb-4">Top Cast</h2>
            <div className="flex items-center gap-4 overflow-x-scroll scrollbar-hide px-4 md:px-6 pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {cast.slice(0, 15).map((person) => (
                    <div key={person.id} className="min-w-[120px] w-[120px] flex flex-col items-center gap-2">
                        <div className="relative h-[120px] w-[120px] overflow-hidden rounded-full bg-neutral-800">
                            {person.profile_path ? (
                                <Image
                                    src={`${IMAGE_BASE_URL_W500}${person.profile_path}`}
                                    alt={person.name}
                                    fill
                                    className="object-cover"
                                    sizes="120px"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-gray-500 text-xs">No Image</div>
                            )}
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-medium text-white line-clamp-1">{person.name}</p>
                            <p className="text-xs text-gray-400 line-clamp-1">{person.character}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
