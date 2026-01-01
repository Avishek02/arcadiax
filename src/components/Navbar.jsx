import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const base = "hover:text-ink";
  const active = "text-ink font-semibold underline underline-offset-8";

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-line">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-violet-500"
        >
          Gamehub ArcadiaX
        </Link>
        <div className="hidden sm:flex items-center gap-6 text-ink/80">
          <NavLink to="/" className={({ isActive }) => (isActive ? active : base)}>
            Home
          </NavLink>
          <NavLink to="/community" className={({ isActive }) => (isActive ? active : base)}>
            Community
          </NavLink>
          {user ? (
            <>
              <NavLink to="/my-profile" className="flex items-center gap-2">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full ring-2 ring-blue-200" />
                ) : (
                  <span className="px-3 py-1 rounded-full bg-ink/5 text-sm">Profile</span>
                )}
              </NavLink>
              <button onClick={logout} className="text-ink/70 hover:text-ink">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? active : base)}>
                Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => (isActive ? active : base)}>
                Register
              </NavLink>
            </>
          )}
        </div>
        <div className="sm:hidden">
          <button onClick={() => setOpen(!open)} className="p-2 rounded-lg bg-ink/5 hover:bg-ink/10 transition">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="sm:hidden bg-white/90 backdrop-blur-md border-t border-line px-6 py-4 space-y-3 text-ink/80"
          >
            <NavLink to="/" onClick={() => setOpen(false)} className="block hover:text-ink">
              Home
            </NavLink>
            <NavLink to="/community" onClick={() => setOpen(false)} className="block hover:text-ink">
              Community
            </NavLink>
            {user ? (
              <>
                <NavLink to="/my-profile" onClick={() => setOpen(false)} className="block hover:text-ink">
                  My Profile
                </NavLink>
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="block text-left hover:text-ink"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setOpen(false)} className="block hover:text-ink">
                  Login
                </NavLink>
                <NavLink to="/register" onClick={() => setOpen(false)} className="block hover:text-ink">
                  Register
                </NavLink>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
