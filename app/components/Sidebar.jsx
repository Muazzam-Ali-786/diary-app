import { useSelector, useDispatch } from "react-redux";
import { setFilter, setSearch, setActiveTags } from "../slices/diarySlice.js";
import { setActiveCategory, setActiveTag } from "../slices/userSlice.js";

const categories = ["All", "Wellness", "Work", "Mindset", "Travel", "Personal"];
const availableTags = ["gratitude", "design", "reflection", "growth", "health", "productivity"];

export default function Sidebar() {
  const dispatch = useDispatch();
  const { search, filter, activeTags } = useSelector((state) => state.diary);
  const { activeCategory, activeTag } = useSelector((state) => state.user);

  const toggleTag = (tag) => {
    const next = activeTags.includes(tag) ? activeTags.filter((item) => item !== tag) : [...activeTags, tag];
    dispatch(setActiveTags(next));
  };

  return (
    <aside className="space-y-6 rounded-[32px] border border-slate-800 bg-slate-950/90 p-5 shadow-glow md:max-w-xs">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Search</p>
        <input
          value={search}
          onChange={(event) => dispatch(setSearch(event.target.value))}
          placeholder="Find your memory"
          className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-500"
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Categories</p>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => {
                dispatch(setFilter(category));
                dispatch(setActiveCategory(category));
              }}
              className={`rounded-3xl px-3 py-2 text-sm transition ${filter === category ? "bg-violet-500 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Tags</p>
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => (
            <button
              type="button"
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`rounded-full px-3 py-2 text-xs transition ${activeTags.includes(tag) ? "bg-fuchsia-500 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"}`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 rounded-3xl border border-slate-800 bg-slate-900/90 p-4">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Active filter</p>
        <p className="text-lg font-semibold text-white">{activeCategory}</p>
        <p className="text-sm text-slate-400">Tag focus: {activeTag}</p>
      </div>
    </aside>
  );
}
