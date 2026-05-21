import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovieDetails } from "../assets/redux/movieslice";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedMovie: details, loading, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [id, dispatch]);

  if (loading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <div className="w-16 h-16 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
    </div>
  );

  if (error) return <div className="text-center text-red-500 mt-10 text-xl">{error}</div>;
  
  if (!details || details.Response === "False") return null;

  return (
    <div className="max-w-6xl mx-auto bg-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden mt-8">
      <div className="md:flex">
        <div className="md:w-1/3">
          <img src={details.Poster !== "N/A" ? details.Poster : "https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg"} 
            alt={details.Title} className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "https://t4.ftcdn.net/jpg/02/12/52/91/360_F_212529193_YRhcQCaJB9ugv5dFzqK25Uo9Ivm7B9Ca.jpg";
            }}
          />
        </div>
        
        <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
          <button onClick={() => navigate(-1)} className="text-blue-400 hover:text-blue-300 mb-6 flex items-center w-max transition">
            &larr; Back to Search
          </button>
          
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{details.Title}</h1>
          <p className="text-slate-400 text-lg mb-6">{details.Year} • {details.Rated} • {details.Runtime}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {details.Genre?.split(', ').map(genre => (
              <span key={genre} className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm font-medium border border-blue-600/30"> {genre} </span>
            ))}
          </div>

          <p className="text-slate-300 text-lg leading-relaxed mb-8">{details.Plot}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-700 pt-6">
            <div>
              <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-1">Director</h3>
              <p className="font-semibold">{details.Director}</p>
            </div>
            <div>
              <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-1">Cast</h3>
              <p className="font-semibold">{details.Actors}</p>
            </div>
            <div>
              <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-1">IMDB Rating</h3>
              <p className="font-semibold text-yellow-400 flex items-center gap-1">
                ⭐ {details.imdbRating} <span className="text-slate-500 text-sm">({details.imdbVotes} votes)</span>
              </p>
            </div>
            <div>
              <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-1">Box Office</h3>
              <p className="font-semibold text-emerald-400">{details.BoxOffice || "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;