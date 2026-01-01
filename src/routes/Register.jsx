import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../lib/firebase";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from "firebase/auth";
import useTitle from "../utils/useTitle";

export default function Register() {
  useTitle("Register");
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();

  const onSubmit = async e => {
    e.preventDefault();
    setErr("");
    if (!/[A-Z]/.test(pass) || !/[a-z]/.test(pass) || pass.length < 6) {
      setErr("Password must contain upper, lower case and be at least 6 characters");
      return;
    }
    try {
      setBusy(true);
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(res.user, { displayName: name, photoURL: photo });
      nav("/login", { replace: true });
    } catch (ex) {
      setErr(ex?.code || "register_failed");
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = async () => {
    try {
      setBusy(true);
      setErr("");
      await signInWithPopup(auth, googleProvider);
      nav("/", { replace: true });
    } catch (ex) {
      setErr(ex?.code || "google_failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex-1 grid place-items-center bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-rose-500 py-20">
      <div className="w-full max-w-lg rounded-2xl border border-white/30 bg-white/25 backdrop-blur-xl shadow-2xl px-8 py-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white text-center">Create Account</h1>
        <p className="mt-2 text-center text-white/90">Join ArcadiaX and explore the gaming universe</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <input className="w-full rounded-xl px-4 py-3 bg-white/80 border border-white/60 outline-none focus:ring-2 focus:ring-white" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
          <input className="w-full rounded-xl px-4 py-3 bg-white/80 border border-white/60 outline-none focus:ring-2 focus:ring-white" placeholder="Photo URL" value={photo} onChange={e => setPhoto(e.target.value)} />
          <input className="w-full rounded-xl px-4 py-3 bg-white/80 border border-white/60 outline-none focus:ring-2 focus:ring-white" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <input className="w-full rounded-xl px-4 py-3 bg-white/80 border border-white/60 outline-none focus:ring-2 focus:ring-white" placeholder="Password" type="password" value={pass} onChange={e => setPass(e.target.value)} />
          {err && <div className="text-sm text-red-100 bg-red-500/30 border border-red-300/40 rounded-xl px-3 py-2">{err}</div>}
          <button disabled={busy} className="w-full py-3 rounded-xl text-white font-semibold shadow-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 hover:brightness-110 disabled:opacity-70">
            {busy ? "Creating Account..." : "Register"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/40" />
          <span className="text-white/90 text-sm">or</span>
          <div className="h-px flex-1 bg-white/40" />
        </div>

        <button onClick={onGoogle} disabled={busy} className="w-full py-3 rounded-xl bg-white text-ink font-medium border border-white/70 shadow-lg hover:shadow-xl disabled:opacity-70 flex items-center justify-center gap-2">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42v-.083H24v8h11.303C33.62 31.91 29.221 35 24 35c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.156 7.957 3.043l5.657-5.657C33.94 5.077 29.211 3 24 3 12.954 3 4 11.954 4 23s8.954 20 20 20 20-8.954 20-20c0-1.34-.138-2.651-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.817C14.39 16.043 18.819 13 24 13c3.059 0 5.842 1.156 7.957 3.043l5.657-5.657C33.94 5.077 29.211 3 24 3 16.318 3 9.656 7.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 43c5.161 0 9.86-1.977 13.409-5.197l-6.191-5.238C29.221 35 24 35 24 35c-5.188 0-9.593-3.047-11.287-7.339l-6.544 5.036C9.564 40.58 16.259 43 24 43z"/><path fill="#1976D2" d="M43.611 20.083H42v-.083H24v8h11.303a11.995 11.995 0 01-4.08 5.243l.003-.002 6.191 5.238C36.894 39.757 44 35 44 23c0-1.34-.138-2.651-.389-3.917z"/></svg>
          Continue with Google
        </button>

        <div className="mt-6 text-center text-white/95">
          Already have an account? <Link to="/login" className="text-yellow-200 hover:text-yellow-100">Login</Link>
        </div>
      </div>
    </section>
  );
}
