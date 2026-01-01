import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useTitle from "../utils/useTitle";
import games from "../data/games.json";

export default function Community() {
  useTitle("Community");
  const featured = [...games].sort((a, b) => Number(b.ratings) - Number(a.ratings)).slice(0, 6);
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
  const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

  return (
    <section className="flex-1 bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-indigo-500 py-14">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/30 bg-white/25 backdrop-blur-xl shadow-2xl px-8 py-10 text-center"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">ArcadiaX Community</h1>
          <p className="mt-2 text-white/90">A creative hub for indie developers and gamers to share, discuss, and grow together.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/login" className="px-6 py-3 rounded-xl text-white font-semibold shadow-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 hover:brightness-110">Sign in to Post</Link>
            <a href="#featured" className="px-6 py-3 rounded-xl bg-white text-ink font-medium border border-white/70 shadow-lg hover:shadow-xl">Browse Highlights</a>
          </div>
        </motion.div>

        <div id="featured" className="mt-10">
          <div className="flex items-end justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Featured Indie Games</h2>
            <span className="text-white/80 text-sm">Top rated selections</span>
          </div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(g => (
              <motion.div key={g.id} variants={item} className="rounded-2xl overflow-hidden border border-white/30 bg-white/10 backdrop-blur-xl shadow-2xl">
                <div className="h-52 w-full overflow-hidden">
                  <motion.img src={g.coverPhoto} alt={g.title} className="h-full w-full object-cover" loading="lazy" whileHover={{ scale: 1.06 }} transition={{ duration: 0.25 }} />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-white">{g.title}</h3>
                    <span className="px-2 py-1 rounded-full text-xs bg-white/30 text-white border border-white/40">{g.ratings}</span>
                  </div>
                  <p className="mt-2 text-sm text-white/80 line-clamp-2">{g.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-white/70">{g.category} • {g.developer}</span>
                    <div className="flex gap-2">
                      <a href={g.downloadLink} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-xl bg-white/20 text-white border border-white/40 shadow-sm hover:shadow">Install</a>
                      <Link to={`/game/${g.id}`} className="px-3 py-2 rounded-xl text-white bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 shadow hover:brightness-110">Details</Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }} className="mt-12 grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/30 bg-white/10 backdrop-blur-xl shadow-2xl p-6 text-white">
            <h3 className="text-xl font-bold">Submit Your Game</h3>
            <p className="mt-1 text-white/80 text-sm">Upload your prototype, demo, or final build to get feedback from the community.</p>
            <Link to="/login" className="inline-block mt-4 px-5 py-2 rounded-xl text-white bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 shadow hover:brightness-110">Post Now</Link>
          </div>
          <div className="rounded-2xl border border-white/30 bg-white/10 backdrop-blur-xl shadow-2xl p-6 text-white">
            <h3 className="text-xl font-bold">Join Playtests</h3>
            <p className="mt-1 text-white/80 text-sm">Discover upcoming games and join playtest sessions to help indie devs improve.</p>
            <a href="#featured" className="inline-block mt-4 px-5 py-2 rounded-xl bg-white/20 text-white border border-white/40 shadow-sm hover:shadow">Find Builds</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
