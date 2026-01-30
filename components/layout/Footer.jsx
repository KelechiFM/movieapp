export default function Footer() {
    return (
        <footer className="w-full border-t border-border bg-black py-6 md:py-0">
            <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4 md:px-6">
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                    Built by Antigravity. The source code is available on <span className="font-bold">GitHub</span>.
                </p>
                <div className="flex gap-4 text-sm text-gray-400">
                    <a href="#" className="hover:text-white">Terms</a>
                    <a href="#" className="hover:text-white">Privacy</a>
                </div>
            </div>
        </footer>
    );
}
