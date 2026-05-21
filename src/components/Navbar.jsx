import { Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../assets/redux/movieslice";

const Navbar = () => {
  const { user, watchlist } = useSelector((state) => state.movies);
  const dispatch = useDispatch();
  const location = useLocation(); 

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-blue-600 tracking-tighter">
          Cine<span className="text-slate-800">Movies</span>
        </Link>
        
        {user ? (
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex items-center gap-4 text-sm font-bold tracking-wide">
              <Link to="/" className={`transition-colors ${location.pathname === '/' ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}
              > Home
              </Link>
              <Link 
                to="/watchlist" 
                className={`flex items-center gap-1.5 transition-colors ${location.pathname === '/watchlist' ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}
              > Saved
                {watchlist && watchlist.length > 0 && (
                  <span className="bg-blue-100 text-blue-700 py-0.5 px-2 rounded-full text-[10px] font-extrabold">
                    {watchlist.length}
                  </span>
                )}
              </Link>
            </div>

            <div className="hidden sm:block w-px h-6 bg-slate-200"></div>

            <span className="text-slate-600 font-medium hidden sm:block">
              Hi, <span className="text-slate-900 font-bold">{user.name}</span>
            </span>
            <button onClick={() => dispatch(logout())} 
              className="px-4 py-2 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors" >
              Sign Out
            </button>
          </div>
        ) : (
          <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-sm font-medium">Guest Mode</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;