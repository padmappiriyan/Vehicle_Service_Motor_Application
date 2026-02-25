import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import MapView from "../components/MapView";
import { FaTools, FaOilCan, FaCarSide, FaSearch, FaMapMarkerAlt, FaClock, FaChevronRight, FaStar } from "react-icons/fa";
import garageImg from "../assets/Images/Image001.png";

function Garage() {
  const navigate = useNavigate();
  const [garages, setGarages] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
      },
      (error) => {
        console.error("Error getting location:", error);
      }
    );
  }, []);

  const fetchGarages = async () => {
    if (!userLocation) return;
    setLoading(true);
    try {
      const res = await api.get(
        `/places/garages?lat=${userLocation.lat}&lng=${userLocation.lng}`
      );
      setGarages(res.data);
    } catch (err) {
      console.error("Error fetching garages:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* === Hero Section === */}
      <section className="relative h-135 w-full flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover  transition-transform duration-1000 "
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${garageImg})` }}
        ></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-6">
          <div className="inline-block px-4 py-1.5 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 rounded-full text-blue-400 text-sm font-bold uppercase tracking-wider mb-2">
            Professional Auto Care
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Find Your Trusted <span className="text-blue-500">Mechanic</span> Near You
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Get your vehicle back on the road in top condition. Browse verified service centers and book appointments instantly.
          </p>
          {userLocation ? (
            <button
              onClick={fetchGarages}
              className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg transition-all shadow-2xl flex items-center justify-center gap-3 mx-auto transform hover:scale-105"
            >
              <FaSearch className="group-hover:rotate-12 transition-transform" />
              Search Nearby Stations
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 text-white/70 italic text-sm">
              <div className="animate-spin h-4 w-4 border-2 border-white/50 border-t-white rounded-full" />
              Obtaining your location...
            </div>
          )}
        </div>
      </section>

      {/* === Service Info Section === */}
      <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-20 w-full mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: FaOilCan, title: "Oil Change", desc: "Engine longevity and performance tuning.", color: "blue" },
            { icon: FaTools, title: "Brake Check", desc: "Critical safety inspections and repairs.", color: "green" },
            { icon: FaCarSide, title: "Maintenance", desc: "Full vehicle diagnostics and servicing.", color: "orange" },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[32px] shadow-xl border border-gray-50 flex flex-col items-center text-center group hover:border-blue-200 transition-all">
              <div className={`p-4 rounded-2xl bg-gray-50 mb-6 group-hover:bg-blue-50 transition-colors`}>
                <item.icon className={`text-3xl text-blue-600`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === Results Section === */}
      <section className="flex-1 max-w-7xl mx-auto px-6 w-full pb-20">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* List Profile */}
          <div className="w-full lg:w-5/12 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-3xl font-black text-gray-900">Nearby Results</h2>
                <p className="text-gray-500">{garages.length} stations found in your perimeter</p>
              </div>
              {loading && <div className="animate-spin h-6 w-6 border-3 border-blue-600 border-t-transparent rounded-full" />}
            </div>

            <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
              {garages.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                  <div className="text-gray-400 text-5xl mb-4 flex justify-center"><FaMapMarkerAlt /></div>
                  <p className="text-gray-500 font-medium">Click search to find mechanics nearby</p>
                </div>
              ) : (
                garages.map((place) => (
                  <div
                    key={place.place_id}
                    onClick={() => navigate(`/garage/${place.place_id}`)}
                    className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <FaChevronRight className="text-blue-600" />
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 font-bold shrink-0">
                        {place.name.charAt(0)}
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {place.name}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <FaMapMarkerAlt className="shrink-0" />
                          <span className="truncate max-w-[200px]">{place.vicinity}</span>
                        </div>
                        <div className="flex items-center gap-3 pt-2">
                          {place.opening_hours?.open_now !== undefined && (
                            <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider ${place.opening_hours.open_now ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                              }`}>
                              {place.opening_hours.open_now ? "Open Now" : "Closed"}
                            </span>
                          )}
                          <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 px-3 py-1 rounded-lg">
                            <FaStar size={10} />
                            <span>{place.rating || "N/A"}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Sticky Map container */}
          <div className="w-full lg:w-7/12 sticky top-28 h-[600px] lg:h-[800px] rounded-[40px] shadow-2xl overflow-hidden border-8 border-white">
            {userLocation ? (
              <MapView userLocation={userLocation} garages={garages} />
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-100 text-gray-400">
                <div className="text-center space-y-4">
                  <div className="animate-pulse flex flex-col items-center">
                    <FaMapMarkerAlt className="text-5xl mb-2" />
                    <p className="font-medium">Waiting for GPS lock...</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CSS for custom scrollbar */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}} />
    </div>
  );
}

export default Garage;
