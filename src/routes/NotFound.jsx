import { Link } from "react-router-dom";
import useTitle from "../utils/useTitle";
export default function NotFound() {
  useTitle("Not Found");
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="text-4xl font-extrabold">404</div>
      <div className="mt-2 text-white/70">Game Not Found</div>
      <Link to="/" className="mt-6 px-5 py-2 rounded-2xl bg-accent-cyan/20 border border-accent-cyan/40 hover:bg-accent-cyan/30">Back to Home</Link>
    </section>
  );
}
