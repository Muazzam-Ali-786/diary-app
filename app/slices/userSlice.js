import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  preferences: {
    theme: "dark",
    layout: "grid",
    notifications: true,
  },
  activeCategory: "All",
  activeTag: "All",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setActiveCategory(state, action) {
      state.activeCategory = action.payload;
    },
    setActiveTag(state, action) {
      state.activeTag = action.payload;
    },
    toggleNotifications(state) {
      state.preferences.notifications = !state.preferences.notifications;
    },
    setTheme(state, action) {
      state.preferences.theme = action.payload;
    },
  },
});

export const { setActiveCategory, setActiveTag, toggleNotifications, setTheme } = userSlice.actions;
export default userSlice.reducer;
