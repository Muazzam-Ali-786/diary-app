import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../slices/authSlice.js";
import { useToast } from "../hooks/useToast.jsx";

export default function LoginPage() {
  const [email, setEmail] = useState("aisha@diaryflow.app");
  const [password, setPassword] = useState("Diary123!");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const toast = useToast();

  useEffect(() => {
    if (auth.token && auth.user) {
      navigate("/dashboard", { replace: true });
    }
  }, [auth, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (result.meta.requestStatus === "fulfilled") {
      toast.addToast("Welcome back! Your diary is ready.", "success");
    } else {
      toast.addToast(result.payload || "Login failed.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_24%),radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.18),transparent_16%),linear-gradient(180deg,#02040b_0%,#090b18_100%)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <section className="space-y-6 rounded-[40px] border border-slate-800 bg-slate-950/90 p-8 shadow-glow sm:p-10">
          <span className="inline-flex rounded-full bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-violet-200">
            Premium diary PWA
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Login to your diary universe</h1>
            <p className="max-w-2xl text-slate-400">Securely access your journal entries, review favorites, and write offline-ready stories in a premium glassmorphism environment.</p>
          </div>
          <div className="grid gap-4 rounded-[32px] border border-slate-800 bg-slate-900/90 p-6">
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span>Offline-ready caching and installable app shell.</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-fuchsia-400" />
              <span>Authenticated UI with mock backend and diary sync.</span>
            </div>
          </div>
        </section>

        <main className="w-full rounded-[40px] border border-slate-800 bg-slate-950/95 p-8 shadow-glow sm:p-10">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Sign in</p>
              <h2 className="text-3xl font-semibold text-white">Enter your credentials</h2>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm text-slate-300">
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-4 text-slate-100 outline-none focus:border-violet-500"
                placeholder="you@example.com"
              />
            </label>
            <label className="block text-sm text-slate-300">
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-4 text-slate-100 outline-none focus:border-violet-500"
                placeholder="••••••••"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              {auth.status === "loading" ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-400">
            Still new here? <Link to="/signup" className="font-semibold text-violet-300 hover:text-violet-200">Create an account</Link>
          </p>
        </main>
      </div>
    </div>
  );
}
