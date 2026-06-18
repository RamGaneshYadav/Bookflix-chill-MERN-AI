import { configureStore, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getAnalytics, getRecommendations, getHistory } from '../services/user.service';
import { getBookSections } from '../services/book.service';

const initialAuthState = {
  user: null,
  token: null,
  isLoading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    clearUser(state) {
      state.user = null;
      state.token = null;
    },
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
  },
});

export const { setUser, clearUser, setLoading } = authSlice.actions;

export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      const [analyticsRes, recommendationsRes, sectionsRes, historyRes] = await Promise.all([
        getAnalytics(),
        getRecommendations(),
        getBookSections(),
        getHistory(),
      ]);

      return {
        analytics: analyticsRes.data,
        recommendations: recommendationsRes.data.recommendations,
        sections: sectionsRes.data.sections,
        history: historyRes.data,
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Unable to load dashboard data');
    }
  }
);

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: 'dark' },
  reducers: {
    setTheme(state, action) {
      state.mode = action.payload;
    },
  },
});

export const { setTheme } = themeSlice.actions;

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    analytics: null,
    recommendations: [],
    sections: [],
    history: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.analytics = action.payload.analytics;
        state.recommendations = action.payload.recommendations;
        state.sections = action.payload.sections;
        state.history = action.payload.history;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    theme: themeSlice.reducer,
    dashboard: dashboardSlice.reducer,
  },
});

export default store;
