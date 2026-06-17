import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

interface Note {
  _id: string;
  title: string;
  content: string;
}

interface NotesState {
  list: Note[];
  loading: boolean;
  error: string | null;
}

const initialState: NotesState = {
  list: [],
  loading: false,
  error: null,
}

const getLiveBackendUrl = async () => {
  const IP = '192.168.100.117';
  const portsToTry = [5001, 5002, 5003, 5004, 5005, 5006, 5007, 5008, 5009, 5010];

  for (const port of portsToTry) {
    try {
      const response = await axios.get(`http://${IP}:${port}/`, { timeout: 800 });
      if (response.status === 200) {
        console.log(`🎯 Frontend successfully connected to live backend port: ${port}`);
        return `http://${IP}:${port}/api/notes`;
      }
    } catch (err) {
      console.log(`🚫 Port ${port} par backend nahi mila, agla try kar rahe hain...`);
    }
  }
  return `http://${IP}:5001/api/notes`;
};

export const fetchNotes = createAsyncThunk(
  'notes/fetchNotes',
  async (token: string, { rejectWithValue }) => {
    try {
      const LIVE_API_URL = await getLiveBackendUrl();
      const response = await axios.get(LIVE_API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Notes fetch nahi ho sake');
    }
  }
);

export const addNote = createAsyncThunk(
  'notes/addNote',
  async ({ noteData, token }: { noteData: { title: string; content: string }; token: string }, { rejectWithValue }) => {
    try {
      const LIVE_API_URL = await getLiveBackendUrl();
      const response = await axios.post(LIVE_API_URL, noteData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Note save nahi ho saka');
    }
  }
);

export const deleteNote = createAsyncThunk(
  'notes/deleteNote',
  async ({ id, token }: { id: string; token: string }, { rejectWithValue }) => {
    try {
      const LIVE_API_URL = await getLiveBackendUrl();
      await axios.delete(`${LIVE_API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Note delete nahi ho saka');
    }
  }
);

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addNote.pending, (state) => {
        state.error = null;
      })
      .addCase(addNote.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      .addCase(addNote.rejected, (state, action) => {
        state.error = action.payload as string;
      }) // 💡 Semi-colon hata kar chaining sahi kar di!
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.list = state.list.filter((note) => note._id !== action.payload);
      });
  },
});

export default notesSlice.reducer;