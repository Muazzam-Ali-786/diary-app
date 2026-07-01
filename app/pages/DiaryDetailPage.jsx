import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiEdit, FiHeart, FiStar, FiTrash2 } from "react-icons/fi";
import { deleteDiary, toggleFavorite } from "../slices/diarySlice.js";
import Toast from "../components/Toast.jsx";

export default function DiaryDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const entries = useSelector((state) => state.diary.entries);
  const toastState = useSelector((state) => state.diary);

  const entry = useMemo(() => entries.find((item) => item.id === id), [entries, id]);

  if (!entry) {
    return (
      <div className="min-h-screen px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-[40px] border border-slate-800 bg-slate-950/90 p-10 text-center shadow-glow">
          <h1 className="text-3xl font-semibold text-white">Diary not found</h1>
          <p className="mt-4 text-slate-400">The entry could have been deleted or the link is invalid.</p>
          <Link to="/dashboard" className="mt-8 inline-flex rounded-3xl bg-violet-500 px-6 py-3 text-white transition hover:bg-violet-400">
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    const result = await dispatch(deleteDiary(entry.id));
    if (result.meta.requestStatus === "fulfilled") {
      navigate("/dashboard");
    }
  };

  const handleFavorite = async () => {
    dispatch(toggleFavorite({ id: entry.id, value: !entry.favorite }));
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
              <FiArrowLeft className="h-4 w-4" /> Back to dashboard
            </Link>
            <h1 className="text-4xl font-semibold text-white">{entry.title}</h1>
            <p className="text-slate-400">{entry.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleFavorite}
              className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 transition hover:border-amber-400"
            >
              {entry.favorite ? <FiStar className="h-4 w-4 text-amber-300" /> : <FiHeart className="h-4 w-4" />}
              {entry.favorite ? "Favorited" : "Save favorite"}
            </button>
            <Link
              to={`/compose/${entry.id}`}
              className="inline-flex items-center gap-2 rounded-3xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              <FiEdit className="h-4 w-4" /> Edit
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-2 rounded-3xl border border-rose-500 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 transition hover:bg-rose-500/20"
            >
              <FiTrash2 className="h-4 w-4" /> Delete
            </button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-[40px] border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
            <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <span className="rounded-full bg-slate-800 px-3 py-1">{entry.category}</span>
              <span>{entry.mood}</span>
              <span>{new Date(entry.updatedAt).toLocaleDateString()}</span>
            </div>
            <div className="max-w-full space-y-6 text-slate-300 [&_p]:leading-8" dangerouslySetInnerHTML={{ __html: entry.content }} />
          </article>

          <aside className="space-y-6 rounded-[40px] border border-slate-800 bg-slate-950/90 p-6 shadow-glow">
            <div className="space-y-3 rounded-[32px] bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Entry snapshot</p>
              <p className="text-lg font-semibold text-white">{entry.tags.map((tag) => `#${tag}`).join(" ")}</p>
            </div>
            <div className="rounded-[32px] bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Favorite status</p>
              <p className="mt-3 text-xl font-semibold text-white">{entry.favorite ? "Saved to favorites" : "Not favorited"}</p>
            </div>
          </aside>
        </div>
      </div>
      <Toast />
    </div>
  );
}
