import { configureStore, createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { activeSection: 'home', menuOpen: false },
  reducers: {
    setActiveSection: (state, action) => { state.activeSection = action.payload; },
    toggleMenu: (state) => { state.menuOpen = !state.menuOpen; },
    closeMenu: (state) => { state.menuOpen = false; }
  }
});

export const { setActiveSection, toggleMenu, closeMenu } = uiSlice.actions;
export const store = configureStore({ reducer: { ui: uiSlice.reducer } });
