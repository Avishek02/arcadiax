import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useAuth } from "../context/AuthProvider";
import useTitle from "../utils/useTitle";

export default function UpdateProfile() {
  useTitle("Update Profile");
  const u = auth.currentUser;
  const { refreshUser } = useAuth();
  const [name, setName] = useState(u?.displayName || "");
  const [photoURL, setPhotoURL] = useState(u?.photoURL || "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);
  const nav = useNavigate();

  const preview = useMemo(() => photoURL?.trim() || "", [photoURL]);

  useEffect(() => {
    if (!u) nav("/login", { replace: true });
  }, [u, nav]);

  const onSubmit = async e => {
    e.preventDefault();
    setErr("");
    if (!name.trim()) {
      setErr("Name is required");
      return;
    }
    setBusy(true);
    try {
      await updateProfile(auth.currentUser, { displayName: name.trim(), photoURL: preview || null });
      if (typeof refreshUser === "function") await refreshUser();
      setOk(true);
      setTimeout(() => nav("/my-profile", { replace: true }), 900);
    } catch (ex) {
      setErr(ex?.code || "update_failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex-1 bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-rose-500 py-14">
      <div className="max-w-xl mx-auto px-6">
        <div className="rounded-3xl border border-white/30 bg-white/25 backdrop-blur-xl shadow-2xl p-8 sm:p-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white text-center">Update Profile</h1>
          <p className="mt-2 text-center text-white/90">Refresh your identity across ArcadiaX</p>

          <div className="mt-6 flex items-center justify-center">
            <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-3xl ring-4 ring-white/40 overflow-hidden bg-white/30">
              {preview ? (
                <img src={preview} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full grid place-items-center text-white text-2xl font-bold">
                  {(name || u?.email || "U").slice(0, 2).toUpperCase()}
                </div>
              )}
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-white/90 mb-1">Name</label>
              <input
                className="w-full rounded-xl px-4 py-3 bg-white/85 border border-white/60 outline-none focus:ring-2 focus:ring-white"
                placeholder="Your display name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-white/90 mb-1">Photo URL</label>
              <input
                className="w-full rounded-xl px-4 py-3 bg-white/85 border border-white/60 outline-none focus:ring-2 focus:ring-white"
                placeholder="https://example.com/avatar.png"
                value={photoURL}
                onChange={e => setPhotoURL(e.target.value)}
              />
            </div>

            {err && <div className="text-sm text-red-100 bg-red-500/30 border border-red-300/40 rounded-xl px-3 py-2">{err}</div>}
            {ok && <div className="text-sm text-emerald-100 bg-emerald-500/30 border border-emerald-300/40 rounded-xl px-3 py-2">Profile updated</div>}

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                disabled={busy}
                className="px-5 py-3 rounded-xl text-white font-semibold shadow-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 hover:brightness-110 disabled:opacity-60"
              >
                {busy ? "Updating..." : "Update Information"}
              </button>
              <Link
                to="/my-profile"
                className="px-5 py-3 rounded-xl bg-white text-ink border border-white/70 shadow hover:shadow-md"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
