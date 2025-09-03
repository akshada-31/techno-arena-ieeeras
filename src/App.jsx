import Navbar from "./components/Navbar";
import Hero from "./components/Hero"

export default function App() {
  return (
    <div className="bg-gradient-to-r from-black via-red-900 to-red-600 min-h-screen text-white">
      <Navbar />
      <Hero />
    </div>
  );
}
