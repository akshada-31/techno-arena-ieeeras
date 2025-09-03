import { motion } from "framer-motion";
import logo from "/logo.png";
import { SiInstagram, SiLinkedin, SiMedium } from "react-icons/si";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative flex items-center"
            style={{ minHeight: "75vh" }}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-8 relative z-10 py-12 md:py-20">
                {/* Left Content */}
                <div className="text-white text-center md:text-left px-2 sm:px-4">
                    <h1 className="font-serif text-12xl md:text-7xl lg:text-6xl">
                        TECHNO ARENA
                    </h1>
                    <p className="mt-4 md:mt-6 text-lg md:text-4xl lg:text-3xl opacity-90 font-serif">
                        ONE ARENA. ONE CODE. INFINITE LOOPS.
                    </p>

                    <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center md:justify-start text-sm">
                        <a href="#" className="flex items-center gap-2 hover:underline">
                            <SiInstagram size={20} color="#E4405F" />
                            Follow on Instagram
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:underline">
                            <SiLinkedin size={20} color="#0077B5" />
                            Connect to LinkedIn
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:underline">
                            <SiMedium size={20} color="#000000" />
                            Follow on Medium
                        </a>

                        {/* Club Website Link */}
                        <a
                            href="https://ieeeras-vit.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:underline"
                        >
                            <span style={{ color: '#ADD8E6' }}>https://ieeeras-vit.vercel.app/</span>
                        </a>
                    </div>
                </div>

                {/* Right Logo */}
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center md:justify-end md:-mt-8"
                >
                    <motion.img
                        src={logo}
                        alt="Techno Arena logo"
                        className="w-72 md:w-full lg:max-w-xl"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    />
                </motion.div>

            </div>
        </section>
    );
}