import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice.js";
import diaryReducer from "../slices/diarySlice.js";
import userReducer from "../slices/userSlice.js";

const STORAGE_KEY = "diaryflow_state_v1";

const loadState = () => {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  if (typeof window === "undefined") return;
  const persisted = {
    auth: state.auth,
    diary: state.diary,
    user: state.user,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    diary: diaryReducer,
    user: userReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState(store.getState());
});
