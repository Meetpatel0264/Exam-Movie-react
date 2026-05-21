import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "./movieslice";

const store = configureStore({
  reducer: {
    movies: movieReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;