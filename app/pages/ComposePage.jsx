import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { createDiary, updateDiary } from "../slices/diarySlice.js";
import DiaryForm from "../components/DiaryForm.jsx";
import Toast from "../components/Toast.jsx";
import { useToast } from "../hooks/useToast.jsx";

export default function ComposePage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const entries = useSelector((state) => state.diary.entries);
  const [loading, setLoading] = useState(false);

  const existingEntry = useMemo(() => entries.find((entry) => entry.id === id), [entries, id]);

  useEffect(() => {
    if (id && !existingEntry) {
      navigate("/dashboard", { replace: true });
    }
  }, [id, existingEntry, navigate]);

  const handleSubmit = async (data) => {
    setLoading(true);
    if (id && existingEntry) {
      const result = await dispatch(updateDiary({ id, updates: data }));
      setLoading(false);
      if (result.meta.requestStatus === "fulfilled") {
        toast.addToast("Diary updated successfully.", "success");
        navigate(`/diary/${id}`);
      } else {
        toast.addToast(result.payload || "Update failed.", "error");
      }
      return;
    }

    const result = await dispatch(createDiary(data));
    setLoading(false);
    if (result.meta.requestStatus === "fulfilled") {
      toast.addToast("New diary entry saved.", "success");
      navigate("/dashboard");
    } else {
      toast.addToast(result.payload || "Could not save entry.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-[40px] border border-slate-800 bg-slate-950/90 p-8 shadow-glow sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{id ? "Edit entry" : "New entry"}</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">{id ? "Polish your memory" : "Capture your next thought"}</h1>
            </div>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="inline-flex items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/90 px-5 py-3 text-sm text-slate-100 transition hover:border-violet-500"
            >
              Back to dashboard
            </button>
          </div>
        </div>

        <div className="rounded-[40px] border border-slate-800 bg-slate-950/90 p-8 shadow-glow sm:p-10">
          <DiaryForm initialData={existingEntry || {}} onSubmit={handleSubmit} loading={loading} submitLabel={id ? "Update entry" : "Save entry"} />
        </div>
      </div>
      <Toast />
    </div>
  );
}
