import { useLocation } from "react-router-dom";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function ForgotPassword() {
  const loc = useLocation();
  const [email, setEmail] = useState(loc.state?.email || "");

  const onReset = async (e) => {
    e.preventDefault();
    await sendPasswordResetEmail(auth, email);
    window.location.href = "https://mail.google.com";
  };

  return (
    <section className="max-w-md mx-auto p-8">
      <h1 className="text-3xl font-bold text-accent-cyan mb-6 text-center">Reset Password</h1>
      <form onSubmit={onReset} className="space-y-4">
        <input className="w-full p-3 rounded-2xl bg-surface border border-white/10"
               placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button className="w-full py-3 rounded-2xl bg-accent-cyan/20 border border-accent-cyan/50 hover:bg-accent-cyan/30">
          Send Reset Link
        </button>
      </form>
    </section>
  );
}
