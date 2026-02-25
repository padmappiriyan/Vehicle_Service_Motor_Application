import { useNavigate } from "react-router-dom";
import Service from "../assets/Images/HomeDesign.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <div
        className="min-h-screen flex items-center bg-center bg-cover relative "
        style={{ backgroundImage: `url(${Service})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 "></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-2xl space-y-6 text-white">
            <h1 className="text-4xl md:text-5xl font-bold">
              Find Nearby Garages <br /> Anytime, Anywhere
            </h1>

            <p className="text-lg text-gray-200">
              This application helps you quickly discover nearby automobile
              garages, mechanics, and repair centers. View opening hours,
              contact details, photos, and get accurate distance information
              before you visit.
            </p>

            <button
              onClick={() => navigate("/garages")}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold
                       hover:bg-blue-700 transition shadow-md cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

    
    </>
  );
}

export default Home;

