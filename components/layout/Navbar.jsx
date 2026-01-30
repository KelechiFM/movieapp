"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/features/SearchInput";
import { UserMenu } from "@/components/layout/UserMenu";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Movies", href: "/movies" },
        { name: "New & Popular", href: "/new-popular" },
        { name: "My List", href: "/my-list" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 z-50 w-full transition-colors duration-300",
                isScrolled ? "bg-black/80 backdrop-blur-sm" : "bg-transparent linear-gradient(to bottom, rgba(0,0,0,0.7) 10%, rgba(0,0,0,0))"
            )}
        >
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-primary">
                    MOVIEAPP
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-gray-300"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <div className="hidden md:block w-64 lg:w-80">
                        <SearchInput />
                    </div>
                    {/* Mobile Search Button */}
                    <button className="md:hidden text-gray-300">
                        <Search className="h-5 w-5" />
                    </button>

                    <div className="hidden md:block">
                        <UserMenu />
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-gray-300"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-black/95 absolute top-16 left-0 w-full h-screen p-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-gray-300 hover:text-primary"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button className="w-full">Sign In</Button>
                    </Link>
                </div>
            )}
        </nav>
    );
}
