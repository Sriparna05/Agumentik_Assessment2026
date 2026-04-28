import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const res = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },
);

export const fetchInsights = createAsyncThunk(
  "tasks/fetchInsights",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const res = await axios.get(`${API_URL}/insights`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: { list: [], insights: null },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.list = action.payload;
    });
    builder.addCase(fetchInsights.fulfilled, (state, action) => {
      state.insights = action.payload;
    });
  },
});

export default taskSlice.reducer;
