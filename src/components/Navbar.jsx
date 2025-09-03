import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="max-w-6xl mx-auto px-4 py-4">
            <ul className="flex flex-wrap justify-center sm:justify-around gap-4 text-white font-semibold text-sm sm:text-base">
                <li className="flex items-center gap-1">
                    <Link to="/" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">🏠 Home</span>
                    </Link>
                </li>
                <li className="flex items-center gap-1">
                    <Link to="/about" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">👤 About</span>
                    </Link>
                </li>
                <li className="flex items-center gap-1">
                    <Link to="/event" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">📅 Event</span>
                    </Link>
                </li>
                <li className="flex items-center gap-1">
                    <Link to="/timeline" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">⏳ Timeline</span>
                    </Link>
                </li>
                <li className="flex items-center gap-1">
                    <Link to="/scoreboard" className="flex items-center gap-1 hover:text-red-600">
                        <span className="text-2xl">🏆 Scoreboard</span>
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
