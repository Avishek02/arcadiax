import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-8 grid gap-6 sm:grid-cols-3 text-sm">
          <div>
            <h3 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400">
              Gamehub ArcadiaX
            </h3>
            <p className="mt-2 text-gray-400">
              Discover, play, and support indie game creators. Built for gamers who value creativity.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-white">Explore</h4>
            <ul className="space-y-1">
              <li><a href="/" className="text-gray-400 hover:text-white">Home</a></li>
              <li><a href="/community" className="text-gray-400 hover:text-white">Community</a></li>
              <li><a href="/login" className="text-gray-400 hover:text-white">Login</a></li>
              <li><a href="/register" className="text-gray-400 hover:text-white">Register</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-white">Connect</h4>
            <ul className="space-y-1">
              <li><a href="#" className="text-gray-400 hover:text-white">Discord</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Twitter</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">YouTube</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 py-5 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-t border-gray-700">
          © 2025 ArcadiaX — All Rights Reserved
        </div>
      </footer>

    </div>
  );
}
