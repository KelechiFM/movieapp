"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store";
import { User as UserIcon } from "lucide-react";

export function UserMenu() {
    const { user } = useAuthStore();

    if (user) {
        return (
            <Link href="/profile">
                <Button variant="ghost" size="icon" className="rounded-full bg-primary/20 hover:bg-primary/30 text-white">
                    <UserIcon className="h-5 w-5" />
                </Button>
            </Link>
        );
    }

    return (
        <Link href="/login">
            <Button variant="default" size="sm">Sign In</Button>
        </Link>
    );
}
