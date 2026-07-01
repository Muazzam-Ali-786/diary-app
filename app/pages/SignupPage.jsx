import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../slices/authSlice.js";
import { useToast } from "../hooks/useToast.jsx";

export default function SignupPage() {
  const [name, setName] = useState("Aisha");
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
    const result = await dispatch(signupUser({ name, email, password }));
    if (result.meta.requestStatus === "fulfilled") {
      toast.addToast("Welcome! Your diary space has been created.", "success");
    } else {
      toast.addToast(result.payload || "Signup failed.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.2),_transparent_22%),radial-gradient(circle_at_75%_8%,rgba(14,165,233,0.16),transparent_20%),linear-gradient(180deg,#02040b_0%,#090b18_100%)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <section className="space-y-6 rounded-[40px] border border-slate-800 bg-slate-950/90 p-8 shadow-glow sm:p-10">
          <span className="inline-flex rounded-full bg-fuchsia-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-fuchsia-200">
            Secure onboarding
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Sign up for DiaryFlow</h1>
            <p className="max-w-2xl text-slate-400">Create a modern journal experience that works without internet and stays beautifully organized on every screen size.</p>
          </div>
          <div className="grid gap-4 rounded-[32px] border border-slate-800 bg-slate-900/90 p-6">
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <span>Installable PWA with offline caching.</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-violet-400" />
              <span>Rich text editor for meaningful entries.</span>
            </div>
          </div>
        </section>

        <main className="w-full rounded-[40px] border border-slate-800 bg-slate-950/95 p-8 shadow-glow sm:p-10">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Get started</p>
              <h2 className="text-3xl font-semibold text-white">Open your diary today</h2>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm text-slate-300">
              Full name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-4 text-slate-100 outline-none focus:border-violet-500"
                placeholder="Your name"
              />
            </label>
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
              className="w-full rounded-3xl bg-fuchsia-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-fuchsia-400"
            >
              {auth.status === "loading" ? "Creating account..." : "Create account"}
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-400">
            Already registered? <Link to="/login" className="font-semibold text-violet-300 hover:text-violet-200">Log in</Link>
          </p>
        </main>
      </div>
    </div>
  );
}
