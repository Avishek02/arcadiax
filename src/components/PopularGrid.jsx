import games from "../data/games.json";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function PopularGrid() {
  const sorted = [...games].sort((a, b) => Number(b.ratings) - Number(a.ratings)).slice(0, 9);
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
  const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

  return (
    <section id="popular" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold">Popular Games</h2>
        <span className="text-ink/50 text-sm">Sorted by rating</span>
      </div>
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map(g => (
          <motion.div key={g.id} variants={item}>
            <Link to={`/game/${g.id}`} className="group block rounded-2xl overflow-hidden card-glass hover:shadow-glass transition">
              <div className="h-52 w-full overflow-hidden">
                <motion.img src={g.coverPhoto} alt={g.title} className="h-full w-full object-cover" whileHover={{ scale: 1.06 }} transition={{ duration: 0.25 }} />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{g.title}</h3>
                  <span className="px-2 py-1 rounded-full text-xs bg-ink/5 border border-line">{g.ratings}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm text-ink/60">
                  <span>{g.category}</span>
                  <span>{g.developer}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
