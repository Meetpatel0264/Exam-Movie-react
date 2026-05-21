import { useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import MovieSearch from './components/MovieSearch';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import Watchlist from './components/WatchList';
import { Toaster } from 'react-hot-toast';

export default function App() {
  const { user } = useSelector((state) => state.movies);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Navbar />

      <main className="container mx-auto p-4 md:p-8">
        {!user ? (
          <div className="flex flex-col items-center justify-center">
             <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Your Personal Movie Library</h2>
                <p className="text-lg text-slate-500 max-w-md mx-auto">Sign in to search for movies, view details, and build your custom watchlist.</p>
             </div>
             <Login />
          </div>
        ) : (
          <>
            <Routes>
              <Route path="/" element={ <PrivateRoute> <MovieSearch /> <MovieList /> </PrivateRoute> } />
              <Route path="/movie/:id" element={ <PrivateRoute> <MovieDetails /> </PrivateRoute> } />
              <Route path="/watchlist" element={ <PrivateRoute> <Watchlist /> </PrivateRoute> } />
            </Routes>
          </>
        )}
      </main>
      <Toaster />
    </div>
  );
}