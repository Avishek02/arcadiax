import { Link } from "react-router-dom";
import useTitle from "../utils/useTitle";
import { useAuth } from "../context/AuthProvider";

export default function MyProfile() {
  useTitle("My Profile");
  const { user, logout } = useAuth();

  const displayName = user?.displayName || "Player";
  const email = user?.email || "";

  return (
    <section className="flex-1 bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-rose-500 py-14">
      <div className="max-w-3xl mx-auto px-6">
        <div className="rounded-3xl border border-white/30 bg-white/25 backdrop-blur-xl shadow-2xl p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt=""
                className="h-28 w-28 sm:h-32 sm:w-32 rounded-3xl object-cover ring-4 ring-white/40"
              />
            ) : (
              <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-3xl grid place-items-center bg-white/30 ring-4 ring-white/40 text-2xl font-bold text-white">
                {displayName.slice(0, 2).toUpperCase()}
              </div>
            )}

            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{displayName}</h1>
              {email && <p className="mt-1 text-white/90">{email}</p>}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/update-profile"
                  className="px-5 py-2.5 rounded-xl text-white font-semibold shadow-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 hover:brightness-110"
                >
                  Update Information
                </Link>
                <button
                  onClick={logout}
                  className="px-5 py-2.5 rounded-xl bg-white text-ink border border-white/70 shadow hover:shadow-md"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/30 bg-white/20 p-6">
            <p className="text-white/80 text-sm">
              Keep your name and photo up to date to personalize your ArcadiaX experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
