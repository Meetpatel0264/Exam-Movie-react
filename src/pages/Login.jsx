import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../assets/redux/movieslice";
import toast from "react-hot-toast";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); 

    if (!email || !password || (isSignUp && !name)) {
      setError("Please fill in all required fields.");
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem("cinevault_users")) || [];
    if (isSignUp) {
      const userExists = registeredUsers.find((u) => u.email === email);
      if (userExists) {
        setError("An account with this email already exists.");
        return;
      }

      const newUser = { name, email, password };
      registeredUsers.push(newUser);
      localStorage.setItem("cinevault_users", JSON.stringify(registeredUsers));
      
      dispatch(login({ name: newUser.name, email: newUser.email }));
      toast.success("Account created successfully!", {style: { background: '#1e293b', color: '#fff' }});
    } else {
      const validUser = registeredUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (validUser) {
        dispatch(login({ name: validUser.name, email: validUser.email }));
        
        toast.success(`Welcome back, ${validUser.name}!`, {style: { background: '#1e293b', color: '#fff' }});
      } else {
        setError("Invalid email or password. Please try again.");
        toast.error("Login failed.", {style: { background: '#ef4444', color: '#fff' }});
      }
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden border border-slate-100">
        
        <div className="bg-slate-900 px-8 py-10 text-center">
          <h2 className="text-3xl font-black text-white tracking-tight mb-2">
            {isSignUp ? "Join CineVault" : "Welcome Back"}
          </h2>
          <p className="text-slate-400 text-sm">
            {isSignUp 
              ? "Create an account to build your ultimate watchlist." 
              : "Enter your credentials to access your library."}
          </p>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium rounded-r-lg"> {error} </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Full Name</label>
                <input type="text" placeholder="John Doe"
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Email Address</label>
              <input type="email" placeholder="you@example.com"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Password</label>
              <input type="password" placeholder="••••••••"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 mt-4" >
              {isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button type="button" onClick={() => { setIsSignUp(!isSignUp); setError("") }}
                className="text-blue-600 font-bold hover:underline" >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;