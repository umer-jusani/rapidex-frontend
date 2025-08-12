import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpenMenu: false,
  user: null,
};

const generalSlice = createSlice({
  name: 'generalSlice',
  initialState,
  reducers: {
    toggleSidebarMenu: (state) => {
      state.sidebarOpenMenu = !state.sidebarOpenMenu;
    },
    setOpenMenu: (state, action) => {
      state.sidebarOpenMenu = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { toggleSidebarMenu, setOpenMenu, setUser, clearUser } = generalSlice.actions;
export default generalSlice.reducer;
