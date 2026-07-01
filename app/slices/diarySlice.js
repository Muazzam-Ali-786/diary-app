import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFetch } from "../services/api.js";

const initialState = {
  entries: [],
  status: "idle",
  error: null,
  search: "",
  filter: "All",
  activeTags: [],
};

const loadFromStorage = () => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("diaryflow_state_v1");
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed?.diary?.entries || [];
  } catch {
    return [];
  }
};

export const fetchDiaries = createAsyncThunk("diary/fetchDiaries", async (_, { rejectWithValue }) => {
  try {
    return await apiFetch("/diaries");
  } catch (error) {
    const fallback = loadFromStorage();
    if (fallback.length > 0) return fallback;
    return rejectWithValue(error.message || "Unable to load diaries.");
  }
});

export const createDiary = createAsyncThunk("diary/createDiary", async (entry, { rejectWithValue, getState }) => {
  try {
    const token = getState().auth.token;
    return await apiFetch("/diaries", "POST", entry, token);
  } catch (error) {
    return rejectWithValue(error.message || "Could not create diary.");
  }
});

export const updateDiary = createAsyncThunk("diary/updateDiary", async ({ id, updates }, { rejectWithValue, getState }) => {
  try {
    const token = getState().auth.token;
    return await apiFetch(`/diaries/${id}`, "PUT", updates, token);
  } catch (error) {
    return rejectWithValue(error.message || "Could not update diary.");
  }
});

export const deleteDiary = createAsyncThunk("diary/deleteDiary", async (id, { rejectWithValue, getState }) => {
  try {
    const token = getState().auth.token;
    await apiFetch(`/diaries/${id}`, "DELETE", null, token);
    return id;
  } catch (error) {
    return rejectWithValue(error.message || "Could not delete diary.");
  }
});

export const toggleFavorite = createAsyncThunk("diary/toggleFavorite", async ({ id, value }, { rejectWithValue, getState }) => {
  try {
    const token = getState().auth.token;
    return await apiFetch(`/diaries/${id}/favorite`, "PATCH", { favorite: value }, token);
  } catch (error) {
    return rejectWithValue(error.message || "Could not update favorite status.");
  }
});

const diarySlice = createSlice({
  name: "diary",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
    setActiveTags(state, action) {
      state.activeTags = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDiaries.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchDiaries.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.entries = action.payload;
      })
      .addCase(fetchDiaries.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
      .addCase(createDiary.fulfilled, (state, action) => {
        state.entries.unshift(action.payload);
      })
      .addCase(updateDiary.fulfilled, (state, action) => {
        state.entries = state.entries.map((entry) => (entry.id === action.payload.id ? action.payload : entry));
      })
      .addCase(deleteDiary.fulfilled, (state, action) => {
        state.entries = state.entries.filter((entry) => entry.id !== action.payload);
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.entries = state.entries.map((entry) => (entry.id === action.payload.id ? action.payload : entry));
      });
  },
});

export const { setSearch, setFilter, setActiveTags } = diarySlice.actions;
export default diarySlice.reducer;
