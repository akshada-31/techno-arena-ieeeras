export default function Navbar() {
    return (
        <nav className="max-w-6xl mx-auto px-4 py-4">
            <ul className="flex flex-wrap justify-center sm:justify-around gap-4 text-white font-semibold text-sm sm:text-base">
                <li className="flex items-center gap-1">
                    <a href="#home" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">🏠 Home</span>
                    </a>
                </li>
                <li className="flex items-center gap-1">
                    <a href="#about" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">👤 About</span>
                    </a>
                </li>
                <li className="flex items-center gap-1">
                    <a href="#event" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">📅 Event</span>
                    </a>
                </li>
                <li className="flex items-center gap-1">
                    <a href="#timeline" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">⏳ Timeline</span>
                    </a>
                </li>
                <li className="flex items-center gap-1">
                    <a href="#scoreboard" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">🏆 Scoreboard</span>
                    </a>
                </li>
            </ul>
        </nav>
    );
}
