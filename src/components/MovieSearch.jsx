import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../assets/redux/movieslice";

const MovieSearch = () => {
  const [term, setTerm] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    const delay = setTimeout(() => {
      if (term) dispatch(fetchMovies(term));
      else dispatch(fetchMovies("Marvel"));
    }, 500);
    return () => clearTimeout(delay);
  }, [term, dispatch]);

  return (
    <div className="max-w-4xl mx-auto mb-10">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        </div>
        <input type="text"
          className="block w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-lg"
          placeholder="Search for movies (e.g. Batman, Avengers...)" onChange={(e) => setTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

export default MovieSearch;