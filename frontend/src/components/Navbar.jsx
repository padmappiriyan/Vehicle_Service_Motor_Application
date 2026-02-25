import { FiArrowUpRight, FiLogOut, FiUser } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutAsync } from "../features/auth/authSlice";

function Navbar() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logoutAsync()).unwrap();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="flex items-center justify-between gap-6 px-6 py-3 
                    bg-black/80 backdrop-blur-md text-white rounded-full 
                    shadow-xl border border-white/10 shadow-black/30 w-full max-w-7xl mx-auto">

      {/* Logo / Icon */}
      <Link to="/" className="w-9 h-9 flex items-center justify-center 
                      bg-white text-black rounded-full hover:rotate-12 transition-all duration-300">
        <FiArrowUpRight size={20} />
      </Link>

      {/* Links */}
      <ul className="flex items-center gap-8 text-sm font-medium">
        <li>
          <Link to="/" className="text-white/70 hover:text-white transition">Home</Link>
        </li>
        <li>
          <Link to="/garages" className="text-white/70 hover:text-white transition">Garages</Link>
        </li>
        <li>
          <Link to="/ai-assistant" className="bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent font-bold hover:scale-105 transition-transform">AI Assistant</Link>
        </li>
        {!isAuthenticated && (
          <li>
            <Link to="/signup" className="text-white/70 hover:text-white transition">Sign Up</Link>
          </li>
        )}
      </ul>

      {/* Auth Section */}
      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="flex items-center gap-2 px-4 py-1.5 text-sm 
                            bg-white/10 border border-white/10 text-white rounded-full 
                            font-medium hover:bg-white/20 transition-all cursor-pointer">
              <FiUser className="text-blue-400" />
              <span>{user?.fullName?.split(' ')[0] || "User"}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="p-2 text-white/50 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-all"
              title="Log Out"
            >
              <FiLogOut size={18} />
            </button>
          </div>
        ) : (
          <Link to="/login" className="px-5 py-1.5 text-sm 
                                bg-white text-black rounded-full 
                                font-semibold hover:bg-neutral-200 transition">
            Log In
          </Link>
        )}
      </div>

    </nav>
  );
}

export default Navbar;