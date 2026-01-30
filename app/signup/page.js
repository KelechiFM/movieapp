"use client";

import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState(''); // Add Name field
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // Update display name
            if (name) {
                await updateProfile(userCredential.user, {
                    displayName: name
                });
            }
            router.push('/');
        } catch (err) {
            setError(err.message || 'Failed to sign up.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center -mt-16 bg-black/50">
            <div className="w-full max-w-md space-y-8 rounded-lg bg-black/80 p-10 shadow-2xl backdrop-blur-sm border border-white/10">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white">Sign Up</h2>
                    <p className="mt-2 text-sm text-gray-400">
                        Create an account to save your favorite movies
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSignup}>
                    <div className="space-y-4">
                        <div>
                            <Input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="bg-[#333] text-white placeholder:text-gray-500 border-none h-12"
                            />
                        </div>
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
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </Button>
                </form>

                <p className="text-center text-gray-400">
                    Already have an account? <Link href="/login" className="text-white hover:underline">Sign in now</Link>.
                </p>
            </div>
        </div>
    );
}
