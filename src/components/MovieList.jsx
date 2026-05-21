import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { toggleWatchlist } from "../assets/redux/movieslice";
import toast from "react-hot-toast";

const MovieList = () => {
  const { list, loading, error, user, watchlist } = useSelector((state) => state.movies);
  const dispatch = useDispatch();

  const isFavorite = (id) => watchlist.some((m) => m.imdbID === id);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
      <p className="text-blue-600 font-medium">Searching the archives...</p>
    </div>
  );

  if (error) return (
    <div className="text-center py-20 bg-red-50 rounded-2xl border border-red-100 mx-4">
      <p className="text-red-500 font-medium">{error}</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {list.map((movie) => (
        <div key={movie.imdbID} className="group relative">
          <Link to={`/movie/${movie.imdbID}`} className="block">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md group-hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
              <div className="relative aspect-2/3">
                <img src={movie.Poster !== "N/A" ? movie.Poster : "https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg"}  alt={movie.Title}
                    className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; 
                      e.target.src = "https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg";
                    }}
                  />
                
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-medium">View Details →</span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-slate-800 truncate pr-8">{movie.Title}</h3>
                <p className="text-slate-500 text-sm">{movie.Year} • {movie.Type}</p>
              </div>
            </div>
          </Link>

          {user && (
            <button
              onClick={() => {
                dispatch(toggleWatchlist(movie));
                if (isFavorite(movie.imdbID)) {
                  toast.error("Removed from Watchlist", {
                    style: { background: '#1e293b', color: '#fff' },
                    iconTheme: { primary: '#ef4444', secondary: '#fff' }
                  });
                } else {
                  toast.success("Added to Watchlist", {
                    style: { background: '#1e293b', color: '#fff' },
                    iconTheme: { primary: '#22c55e', secondary: '#fff' }
                  });
                }
              }}
              className={`absolute top-4 right-4 p-2 rounded-full shadow-lg transition-all duration-200 z-10 ${
                isFavorite(movie.imdbID) 
                ? "bg-red-500 text-white scale-110" 
                : "bg-white/90 text-slate-400 hover:text-red-500 hover:scale-110"
              }`}
              title={isFavorite(movie.imdbID) ? "Remove from Watchlist" : "Add to Watchlist"}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5" 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path  fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      ))}

      {list.length === 0 && !loading && (
        <div className="col-span-full text-center py-20 text-slate-400">
          No movies found. Try searching for something else!
        </div>
      )}
    </div>
  );
};

export default MovieList;