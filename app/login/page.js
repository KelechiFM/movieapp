"use client";

import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push('/');
        } catch (err) {
            setError('Failed to sign in. Please check your credentials.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center -mt-16 bg-black/50"> {/* -mt-16 to offset navbar padding */}
            <div className="w-full max-w-md space-y-8 rounded-lg bg-black/80 p-10 shadow-2xl backdrop-blur-sm border border-white/10">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white">Sign In</h2>
                    <p className="mt-2 text-sm text-gray-400">
                        Welcome back to MovieApp
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                    <div className="space-y-4">
                        <div>
                            <Input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-[#333] text-white placeholder:text-gray-500 border-none h-12"
                            />
                        </div>
                        <div>
                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="bg-[#333] text-white placeholder:text-gray-500 border-none h-12"
                            />
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

                    <Button type="submit" className="w-full h-12 bg-primary hover:bg-red-700 text-white font-bold" disabled={loading}>
                        {loading ? 'Signing In...' : 'Sign In'}
                    </Button>
                </form>

                <p className="text-center text-gray-400">
                    New to MovieApp? <Link href="/signup" className="text-white hover:underline">Sign up now</Link>.
                </p>
            </div>
        </div>
    );
}
