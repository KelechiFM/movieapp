"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Loader2 } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { searchMovies } from '@/lib/tmdb';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { IMAGE_BASE_URL_W500 } from '@/lib/constants';
import Image from 'next/image';

export function SearchInput({ className }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const debouncedQuery = useDebounce(query, 500);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const fetchResults = async () => {
            if (!debouncedQuery) {
                setResults([]);
                return;
            }
            setLoading(true);
            try {
                const data = await searchMovies(debouncedQuery);
                setResults(data ? data.slice(0, 5) : []); // limit to 5 suggestions
                setIsOpen(true);
            } catch (error) {
                console.error("Search error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [debouncedQuery]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?query=${encodeURIComponent(query)}`);
            setIsOpen(false);
        }
    };

    return (
        <div ref={wrapperRef} className={`relative max-w-md w-full ${className}`}>
            <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                    className="pl-9 pr-8 bg-neutral-900 border-neutral-700 focus:border-primary text-white"
                    placeholder="Search movies..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query && setIsOpen(true)}
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => { setQuery(''); setResults([]); }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 hover:text-white text-gray-400"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </form>

            {/* Autocomplete Dropdown */}
            {isOpen && results.length > 0 && (
                <div className="absolute top-full mt-2 w-full rounded-md border border-neutral-700 bg-neutral-900 shadow-xl overflow-hidden z-50">
                    {loading && <div className="p-2 text-center text-gray-400"><Loader2 className="h-4 w-4 animate-spin inline" /></div>}

                    <div className="flex flex-col">
                        {results.map(movie => (
                            <Link
                                key={movie.id}
                                href={`/movie/${movie.id}`}
                                className="flex items-center gap-3 p-3 hover:bg-white/10 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                <div className="relative h-12 w-8 shrink-0 bg-neutral-800 rounded overflow-hidden">
                                    {movie.poster_path && (
                                        <Image
                                            src={`${IMAGE_BASE_URL_W500}${movie.poster_path}`}
                                            alt={movie.title}
                                            fill
                                            className="object-cover"
                                        />
                                    )}
                                </div>
                                <div className="overflow-hidden">
                                    <p className="text-sm font-medium text-white truncate">{movie.title}</p>
                                    <p className="text-xs text-gray-400">{movie.release_date?.split('-')[0]}</p>
                                </div>
                            </Link>
                        ))}
                        <button
                            onClick={handleSearch}
                            className="p-3 text-xs text-center text-primary font-medium hover:bg-white/5 border-t border-neutral-800"
                        >
                            See all results for "{query}"
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
