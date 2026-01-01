import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = e => {
    e.preventDefault();
    setErr("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErr("Enter a valid email address");
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setOk(true);
      setEmail("");
      setTimeout(() => setOk(false), 2600);
    }, 900);
  };

  return (
    <section className="py-14 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-10 -left-10 h-56 w-56 rounded-full blur-3xl opacity-40 bg-fuchsia-400/40" />
        <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full blur-3xl opacity-40 bg-indigo-400/40" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl mx-auto px-6"
      >
        <div className="relative rounded-2xl p-[2px] bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500">
          <div className="rounded-2xl bg-white/70 backdrop-blur-xl border border-white/60">
            <div className="px-6 py-8 sm:px-10">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-ink">Stay in the loop</h3>
                <p className="mt-2 text-ink/70">Monthly drops, early betas, and zero spam.</p>
              </div>

              <AnimatePresence initial={false} mode="wait">
                {!ok ? (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 grid sm:grid-cols-[1fr_auto] gap-3"
                  >
                    <div>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="your@email"
                        className={`w-full rounded-xl px-4 py-3 outline-none border bg-white/90 focus:ring-2 ${err ? "border-rose-400 focus:ring-rose-200" : "border-ink/10 focus:ring-indigo-200"}`}
                      />
                      {err && <div className="mt-2 text-sm text-rose-600">{err}</div>}
                    </div>
                    <motion.button
                      type="submit"
                      disabled={busy}
                      whileHover={{ scale: busy ? 1 : 1.03 }}
                      whileTap={{ scale: busy ? 1 : 0.98 }}
                      className="px-6 py-3 rounded-xl text-white font-semibold shadow-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 disabled:opacity-60"
                    >
                      {busy ? "Subscribing..." : "Subscribe"}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 flex flex-col items-center gap-3"
                  >
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="h-12 w-12 rounded-full grid place-items-center bg-emerald-500 text-white text-xl"
                    >
                      ✓
                    </motion.div>
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-ink">Subscribed</h4>
                      <p className="text-ink/70 text-sm">You’ll get the next drop in your inbox.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
