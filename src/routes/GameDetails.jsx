import { useParams } from "react-router-dom";
import useAuthGuard from "../hooks/useAuthGuard";
import useTitle from "../utils/useTitle";
import games from "../data/games.json";

export default function GameDetails() {
  const { loading } = useAuthGuard();
  const { id } = useParams();
  const game = games.find(g => String(g.id) === String(id));
  useTitle(game ? game.title : "Game");
  if (loading) return null;
  if (!game) return <div className="p-10 text-center">Not Found</div>;
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid md:grid-cols-2 gap-8">
        <img src={game.coverPhoto} alt={game.title} className="w-full h-72 object-cover rounded-2xl border border-line shadow-soft" />
        <div>
          <h1 className="text-3xl font-bold">{game.title}</h1>
          <p className="mt-3 text-ink/70">{game.description}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-xl card-glass">Category: {game.category}</div>
            <div className="p-3 rounded-xl card-glass">Developer: {game.developer}</div>
            <div className="p-3 rounded-xl card-glass">Ratings: {game.ratings}</div>
            <div className="p-3 rounded-xl card-glass break-all">ID: {game.id}</div>
          </div>
          <a href={game.downloadLink} target="_blank" rel="noreferrer" className="inline-block mt-6 px-6 py-3 rounded-2xl bg-white border border-line shadow-soft">Install</a>
        </div>
      </div>

    </section>
  );
}
