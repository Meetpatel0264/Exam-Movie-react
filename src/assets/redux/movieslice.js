import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL, API_KEY } from "../../api";

export const fetchMovies = createAsyncThunk("movies/fetchMovies", async (term) => {
  const response = await axios.get(`${BASE_URL}?s=${term}&apikey=${API_KEY}`);
  return response.data.Search || [];
});

export const fetchMovieDetails = createAsyncThunk("movies/fetchDetails", async (id) => {
  const response = await axios.get(`${BASE_URL}?i=${id}&apikey=${API_KEY}&plot=full`);
  return response.data;
});

const storedUser = JSON.parse(localStorage.getItem("movie_user")) || null;
const storedWatchlist = storedUser ? (JSON.parse(localStorage.getItem(`watchlist_${storedUser.email}`))||[]):[];

const movieSlice = createSlice({
  name: "movies",
  initialState: { 
    list: [], 
    selectedMovie: null, 
    loading: false, 
    error: null, 
    user: storedUser, 
    watchlist: storedWatchlist 
  },
  reducers: {
    login: (state, action) => { 
      state.user = action.payload; 
      localStorage.setItem("movie_user", JSON.stringify(action.payload));
      state.watchlist = JSON.parse(localStorage.getItem(`watchlist_${action.payload.email}`)) || [];
    },
    logout: (state) => { 
      state.user = null;
      state.watchlist = []; 
      localStorage.removeItem("movie_user");
    },
    toggleWatchlist: (state, action) => {
      const movie = action.payload;
      const index = state.watchlist.findIndex((m) => m.imdbID === movie.imdbID);
      
      if (index >= 0) {
        state.watchlist.splice(index, 1);
      } else {
        state.watchlist.push(movie);
      }
      
      localStorage.setItem(`watchlist_${state.user.email}`, JSON.stringify(state.watchlist));
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => { 
        state.loading = true; 
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch movies. Please try again.";
      })
      .addCase(fetchMovieDetails.pending, (state) => {
        state.selectedMovie = null;
        state.loading = true;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.selectedMovie = action.payload;
        state.loading = false;
      });
  },
});

export const { login, logout, toggleWatchlist } = movieSlice.actions;
export default movieSlice.reducer;