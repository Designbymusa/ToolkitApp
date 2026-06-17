import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const getLiveUrl = async () => {
  const IP = '192.168.100.117';
  for (const port of [5001, 5002, 5003, 5004, 5005, 5006, 5007, 5008, 5009, 5010]) {
    try {
      const res = await axios.get(`http://${IP}:${port}/`, { timeout: 500 });
      if (res.status === 200) return `http://${IP}:${port}/api/expenses`;
    } catch {}
  }
  return `http://${IP}:5001/api/expenses`;
};

export const fetchExpenses = createAsyncThunk('expenses/fetchExpenses', async (token: string) => {
  const url = await getLiveUrl();
  const res = await axios.get(url, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
});

export const addExpense = createAsyncThunk('expenses/addExpense', async ({ data, token }: { data: { title: string; amount: number; type: string }; token: string }) => {
  const url = await getLiveUrl();
  const res = await axios.post(url, data, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
});

export const deleteExpense = createAsyncThunk('expenses/deleteExpense', async ({ id, token }: { id: string; token: string }) => {
  const url = await getLiveUrl();
  await axios.delete(`${url}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  return id;
});

const expensesSlice = createSlice({
  name: 'expenses',
  initialState: { list: [] as any[] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpenses.fulfilled, (state, action) => { state.list = action.payload; })
      .addCase(addExpense.fulfilled, (state, action) => { state.list.unshift(action.payload); })
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.list = state.list.filter(e => e._id !== action.payload);
      });
  }
});
export default expensesSlice.reducer;