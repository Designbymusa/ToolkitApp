import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const getLiveUrl = async () => {
  const IP = '192.168.100.117';
  for (const port of [5001, 5002, 5003, 5004, 5005, 5006, 5007, 5008, 5009, 5010]) {
    try {
      const res = await axios.get(`http://${IP}:${port}/`, { timeout: 500 });
      if (res.status === 200) return `http://${IP}:${port}/api/tasks`;
    } catch {}
  }
  return `http://${IP}:5001/api/tasks`;
};

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async (token: string) => {
  const url = await getLiveUrl();
  const res = await axios.get(url, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
});

export const addTask = createAsyncThunk('tasks/addTask', async ({ title, token }: { title: string; token: string }) => {
  const url = await getLiveUrl();
  const res = await axios.post(url, { title }, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
});

export const toggleTask = createAsyncThunk('tasks/toggleTask', async ({ id, token }: { id: string; token: string }) => {
  const url = await getLiveUrl();
  const res = await axios.put(`${url}/${id}`, {}, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async ({ id, token }: { id: string; token: string }) => {
  const url = await getLiveUrl();
  await axios.delete(`${url}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  return id;
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { list: [] as any[], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => { state.list = action.payload; })
      .addCase(addTask.fulfilled, (state, action) => { state.list.unshift(action.payload); })
      .addCase(toggleTask.fulfilled, (state, action) => {
        const index = state.list.findIndex(t => t._id === action.payload._id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.list = state.list.filter(t => t._id !== action.payload);
      });
  }
});
export default tasksSlice.reducer;