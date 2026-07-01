import { Link } from "react-router-dom";
import { FiHeart, FiStar, FiArrowRight } from "react-icons/fi";

export default function DiaryCard({ entry }) {
  return (
    <article className="group rounded-[32px] border border-slate-800 bg-slate-950/90 p-6 shadow-glow transition hover:-translate-y-1 hover:border-violet-500">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{entry.category}</p>
          <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">{entry.title}</h3>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          {entry.favorite ? <FiStar className="h-5 w-5 text-amber-400" /> : <FiHeart className="h-5 w-5" />}
        </div>
      </div>

      <div className="mt-4 max-h-24 overflow-hidden text-slate-300 leading-6" dangerouslySetInnerHTML={{ __html: entry.content }} />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
        <div className="flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-slate-800 px-3 py-1">
              #{tag}
            </span>
          ))}
        </div>
        <Link
          to={`/diary/${entry.id}`}
          className="inline-flex items-center gap-2 rounded-3xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-violet-500"
        >
          Read more
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
