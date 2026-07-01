export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-[220px] items-center justify-center rounded-[32px] border border-slate-700 bg-slate-950/85 p-8 shadow-glow">
      <div className="flex items-center gap-3 text-slate-300">
        <div className="h-4 w-4 animate-pulse rounded-full bg-violet-400" />
        <span className="text-sm font-medium">{label}</span>
      </div>
    </div>
  );
}
