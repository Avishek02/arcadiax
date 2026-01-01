export default function Menu() {
  return (
    <section className="max-w-md mx-auto p-6">
      <div className="grid gap-3 text-lg">
        <a href="/" className="px-4 py-3 rounded-xl bg-white border border-line">Home</a>
        <a href="/community" className="px-4 py-3 rounded-xl bg-white border border-line">Community</a>
        <a href="/login" className="px-4 py-3 rounded-xl bg-white border border-line">Login</a>
        <a href="/register" className="px-4 py-3 rounded-xl bg-white border border-line">Register</a>
      </div>
    </section>
  );
}
