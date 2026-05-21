import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { toggleWatchlist } from "../assets/redux/movieslice";

const Watchlist = () => {
  const { watchlist } = useSelector((state) => state.movies);
  const dispatch = useDispatch();

  if (watchlist.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-700 mb-4">Your Vault is Empty!</h2>
        <p className="text-slate-500 mb-8">You haven't added any movies to your watchlist yet.</p>
        <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Go Find Movies
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-extrabold text-slate-900 mb-8">My Saved Movies</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {watchlist.map((movie) => (
          <div key={movie.imdbID} className="group relative">
            <Link to={`/movie/${movie.imdbID}`} className="block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-md group-hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                <div className="relative aspect-[2/3]">
                  <img 
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg"} 
                    alt={movie.Title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-white font-medium">View Details →</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-800 truncate pr-8">{movie.Title}</h3>
                  <p className="text-slate-500 text-sm">{movie.Year}</p>
                </div>
              </div>
            </Link>

            <button onClick={() => dispatch(toggleWatchlist(movie))}
              className="absolute top-4 right-4 p-2 rounded-full shadow-lg transition-all duration-200 z-10 bg-red-500 text-white hover:scale-110"
              title="Remove from Watchlist" >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Watchlist;