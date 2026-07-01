import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiBell, FiMenu, FiPlus, FiLogOut } from "react-icons/fi";
import { useState } from "react";
import { useToast } from "../hooks/useToast.jsx";
import { requestNotificationPermission, subscribeToPush } from "../services/pushNotifications.js";
import { useDispatch } from "react-redux";
import { logout } from "../slices/authSlice.js";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const auth = useSelector((state) => state.auth);
  const location = useLocation();
  const toast = useToast();
  const dispatch = useDispatch();

  const handlePush = async () => {
    const result = await requestNotificationPermission();
    if (!result.supported) {
      toast.addToast("Push notifications are not supported by this browser.", "warning");
      return;
    }

    if (result.status !== "granted") {
      toast.addToast("Notification permission denied. Enable notifications to receive updates.", "warning");
      return;
    }

    const subscription = await subscribeToPush();
    if (subscription) {
      toast.addToast("Notifications enabled for diary reminders.", "success");
    } else {
      toast.addToast("Unable to subscribe to push updates.", "error");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 px-4 py-4 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-3xl border border-slate-700 bg-slate-900/80 text-slate-200 transition hover:border-violet-500 hover:text-white sm:hidden"
            onClick={() => setDrawerOpen((open) => !open)}
          >
            <FiMenu className="h-5 w-5" />
          </button>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 shadow-glow sm:px-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">DiaryFlow</p>
            <h1 className="text-base font-semibold text-white">Manage your daily reflections</h1>
          </div>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <Link
            to="/compose"
            className="inline-flex items-center gap-2 rounded-3xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            <FiPlus className="h-4 w-4" />
            New Entry
          </Link>

          <button
            type="button"
            onClick={handlePush}
            className="inline-flex h-11 items-center gap-2 rounded-3xl border border-slate-700 bg-slate-900/90 px-4 text-sm text-slate-200 transition hover:border-violet-500"
          >
            <FiBell className="h-4 w-4" />
            Reminders
          </button>

          <button
            type="button"
            onClick={() => dispatch(logout())}
            className="inline-flex h-11 items-center gap-2 rounded-3xl border border-slate-700 bg-slate-900/90 px-4 text-sm text-slate-200 transition hover:border-rose-500"
          >
            <FiLogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="mt-4 sm:hidden">
          <nav className="space-y-3 rounded-3xl border border-slate-800 bg-slate-950/95 p-4 shadow-glow">
            <Link to="/compose" className="block rounded-3xl bg-slate-900 px-4 py-3 text-sm text-slate-100 transition hover:bg-slate-800">
              Create entry
</Link>
            <button
              type="button"
              onClick={handlePush}
              className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-left text-sm text-slate-100 transition hover:border-violet-500"
            >
              Enable notifications
            </button>
            <button
              type="button"
              onClick={() => dispatch(logout())}
              className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-left text-sm text-slate-100 transition hover:border-rose-500"
            >
              Sign out
            </button>
          </nav>
        </div>
      )}
      {location.pathname === "/dashboard" && <div className="mt-4 h-px bg-slate-800" />}
    </header>
  );
}
