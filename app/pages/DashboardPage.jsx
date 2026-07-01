import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchDiaries } from "../slices/diarySlice.js";
import { logout } from "../slices/authSlice.js";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DiaryCard from "../components/DiaryCard.jsx";
import Loader from "../components/Loader.jsx";
import Toast from "../components/Toast.jsx";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { entries, status, search, filter, activeTags } = useSelector((state) => state.diary);
  const auth = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchDiaries());
  }, [dispatch]);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const searchMatch = [entry.title, entry.subtitle, entry.content].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      );
      const categoryMatch = filter === "All" || entry.category === filter;
      const tagMatch = activeTags.length === 0 || activeTags.every((tag) => entry.tags.includes(tag));
      return searchMatch && categoryMatch && tagMatch;
    });
  }, [entries, search, filter, activeTags]);

  const favoriteCount = entries.filter((entry) => entry.favorite).length;
  const recentCount = entries.filter((entry) => new Date(entry.createdAt) > new Date(Date.now() - 1000 * 60 * 60 * 24 * 7)).length;

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-8 xl:px-8">
        <div className="flex-1 space-y-6">
          <section className="rounded-[32px] border border-slate-800 bg-slate-950/90 p-6 shadow-glow sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">Welcome back</p>
                <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Keep your story moving.</h2>
                <p className="mt-4 max-w-2xl text-slate-400">Create, search, and manage diary entries with secure offline support. Every thought stays accessible across all screen sizes.</p>
              </div>
              <div className="rounded-[32px] border border-slate-800 bg-slate-900/90 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Signed in as</p>
                <p className="mt-3 text-xl font-semibold text-white">{auth?.name || "Diary user"}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-3xl bg-slate-950/80 p-4 text-center">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Entries</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{entries.length}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4 text-center">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Favorites</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{favoriteCount}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4 text-center">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Recent</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{recentCount}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <div className="space-y-6">
              <div className="rounded-[32px] border border-slate-800 bg-slate-950/90 p-6 shadow-glow">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Diary timeline</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Your latest reflections</h3>
                  </div>
                  <Link
                    to="/compose"
                    className="inline-flex items-center justify-center rounded-3xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
                  >
                    Add new entry
                  </Link>
                </div>
              </div>

              {status === "loading" ? (
                <Loader label="Loading diaries..." />
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
                  {filteredEntries.length === 0 ? (
                    <div className="rounded-[32px] border border-slate-800 bg-slate-950/90 p-10 text-center text-slate-400">
                      No entries match your filter. Try a broader search or add a new diary.
                    </div>
                  ) : (
                    filteredEntries.map((entry) => <DiaryCard key={entry.id} entry={entry} />)
                  )}
                </div>
              )}
            </div>
            <Sidebar />
          </section>
        </div>
      </div>
      <Toast />
    </div>
  );
}
