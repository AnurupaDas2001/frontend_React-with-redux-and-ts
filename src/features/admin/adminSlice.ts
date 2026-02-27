import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllUsers } from "../../api/admin.api";

interface AdminState {
  users: any[];
  loading: boolean;
}

const initialState: AdminState = {
  users: [],
  loading: false,
};

export const fetchUsers = createAsyncThunk(
  "admin/users",
  async () => {
    const res = await getAllUsers();
    return res;
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default adminSlice.reducer;