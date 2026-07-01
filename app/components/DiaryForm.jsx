import { useEffect, useRef, useState } from "react";
import { FiBold, FiItalic, FiList, FiUnderline } from "react-icons/fi";

const categories = ["Wellness", "Work", "Mindset", "Travel", "Personal"];

export default function DiaryForm({ initialData = {}, onSubmit, loading, submitLabel }) {
  const [title, setTitle] = useState(initialData.title || "");
  const [subtitle, setSubtitle] = useState(initialData.subtitle || "");
  const [category, setCategory] = useState(initialData.category || categories[0]);
  const [tags, setTags] = useState((initialData.tags || []).join(", "));
  const [mood, setMood] = useState(initialData.mood || "✨");
  const [favorite, setFavorite] = useState(initialData.favorite || false);
  const [content, setContent] = useState(initialData.content || "<p>Your diary text goes here...</p>");
  const editorRef = useRef(null);

  useEffect(() => {
    if (initialData.content) {
      setContent(initialData.content);
    }
  }, [initialData.content]);

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
    editorRef.current?.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalized = {
      title: title.trim() || "Untitled reflection",
      subtitle: subtitle.trim() || "Private memory",
      category,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      mood,
      favorite,
      content: content || "<p>Today I wrote a fresh diary entry.</p>",
    };
    onSubmit(normalized);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-violet-500"
            placeholder="Entry title"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Subtitle
          <input
            value={subtitle}
            onChange={(event) => setSubtitle(event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-violet-500"
            placeholder="A short mood note"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <label className="space-y-2 text-sm text-slate-300">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-violet-500"
          >
            {categories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Tags
          <input
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-violet-500"
            placeholder="gratitude, travel"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Mood
          <input
            value={mood}
            onChange={(event) => setMood(event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-violet-500"
            placeholder="✨"
          />
        </label>
      </div>

      <div className="rounded-[28px] border border-slate-800 bg-slate-900/90 p-4 shadow-glow">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-800 pb-3 text-slate-400">
          <button type="button" onClick={() => applyFormat("bold")} className="rounded-3xl bg-slate-950 px-3 py-2 text-sm transition hover:bg-slate-800">
            <FiBold />
          </button>
          <button type="button" onClick={() => applyFormat("italic")} className="rounded-3xl bg-slate-950 px-3 py-2 text-sm transition hover:bg-slate-800">
            <FiItalic />
          </button>
          <button type="button" onClick={() => applyFormat("underline")} className="rounded-3xl bg-slate-950 px-3 py-2 text-sm transition hover:bg-slate-800">
            <FiUnderline />
          </button>
          <button type="button" onClick={() => applyFormat("insertUnorderedList")} className="rounded-3xl bg-slate-950 px-3 py-2 text-sm transition hover:bg-slate-800">
            <FiList />
          </button>
          <label className="ml-auto flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={favorite} onChange={() => setFavorite((value) => !value)} className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-violet-500" />
            Favorite
          </label>
        </div>
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          className="rich-editor mt-4"
          onInput={(event) => setContent(event.currentTarget.innerHTML)}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Saving entry..." : submitLabel}
      </button>
    </form>
  );
}
