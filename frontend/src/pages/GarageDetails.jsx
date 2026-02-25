import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getGarageDetails } from "../services/placesApi";
import { getAISummary } from "../services/aiApi";
import garageImg from "../assets/Images/Help.png";
import { FiCalendar, FiClock, FiMapPin, FiPhone } from "react-icons/fi";

function GarageDetails() {
  const { placeId } = useParams();
  const [garage, setGarage] = useState(null);
  const [aiSummary, setAiSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);

  const handleSummarize = async () => {
    if (!garage?.reviews) return;
    setLoadingSummary(true);
    try {
      const reviewTexts = garage.reviews.map(r => r.text);
      const data = await getAISummary(reviewTexts);
      setAiSummary(data.summary);
    } catch (err) {
      console.error("Failed to get AI summary", err);
    } finally {
      setLoadingSummary(false);
    }
  };

  useEffect(() => {
    if (placeId) {
      getGarageDetails(placeId).then(setGarage);
    }
  }, [placeId]);

  if (!garage) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-gray-600 text-lg font-medium">
            Loading garage details...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className=" h-full ">
        {/* ================= HERO SECTION ================= */}
        <div
          className="relative h-140 w-full bg-cover  flex items-center"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${garageImg})` }}
        >
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-2xl text-white">
              {/* Hotline Badge */}
              <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <div className="bg-blue-600 p-2 rounded-full shadow-lg">
                  <FiPhone className="text-lg text-white" />
                </div>
                <span className="text-xs font-bold tracking-widest uppercase">
                  24HR Emergency Hotline
                </span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                Expert Help <br />
                <span className="text-blue-400">On The Road</span>
              </h1>

              <p className="text-lg text-gray-200 mb-8 max-w-lg">
                Providing professional automobile services and emergency support whenever you need it most.
              </p>

              {garage.formatted_phone_number ? (
                <a
                  href={`tel:${garage.formatted_phone_number}`}
                  className="inline-flex items-center gap-3 text-3xl font-black text-white hover:text-blue-400 transition-colors"
                >
                  <span className="bg-blue-600 px-4 py-2 rounded-xl shadow-xl">
                    {garage.formatted_phone_number}
                  </span>
                </a>
              ) : (
                <p className="text-gray-300 italic">Phone number not available</p>
              )}
            </div>
          </div>
        </div>

        {/* ================= INFO STRIP (Centered & Overlapping) ================= */}
        <div className="max-w-7xl mx-auto px-6 -mt-15 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100">

            {/* Appointment */}
            <div className="border-b md:border-b-0 lg:border-r border-gray-100 group">
              <div className="bg-blue-700 text-white p-5 flex items-center justify-center gap-3 group-hover:bg-blue-800 transition-colors">
                <FiCalendar className="text-xl" />
                <p className="font-bold uppercase tracking-wider text-sm">Appointment</p>
              </div>
              <div className="p-8">
                <h4 className="font-bold text-gray-900 mb-2">Free Services</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Free Diagnosis & Brake Checks
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Photo & Video updates
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Real-time sharing
                  </li>
                </ul>
              </div>
            </div>

            {/* Working Time */}
            <div className="border-b md:border-b-0 lg:border-r border-gray-100 group">
              <div className="bg-blue-700 text-white p-5 flex items-center justify-center gap-3 group-hover:bg-blue-800 transition-colors">
                <FiClock className="text-xl" />
                <p className="font-bold uppercase tracking-wider text-sm">Working Hours</p>
              </div>
              <div className="p-8">
                <h4 className="font-bold text-gray-900 mb-2">Open Daily</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p className="font-medium text-blue-600">
                    {garage?.opening_hours?.weekday_text?.[0] || "24/7 Availability"}
                  </p>
                  <p>{garage?.opening_hours?.weekday_text?.[1] || ""}</p>
                  <p>{garage?.opening_hours?.weekday_text?.[2] || ""}</p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="border-b md:border-b-0 lg:border-r border-gray-100 group">
              <div className="bg-blue-700 text-white p-5 flex items-center justify-center gap-3 group-hover:bg-blue-800 transition-colors">
                <FiMapPin className="text-xl" />
                <p className="font-bold uppercase tracking-wider text-sm">Our Location</p>
              </div>
              <div className="p-8">
                <h4 className="font-bold text-gray-900 mb-2">Visit Us At</h4>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  {garage?.formatted_address || "Address info coming soon"}
                </p>
              </div>
            </div>

            {/* Hotline */}
            <div className="group">
              <div className="bg-blue-700 text-white p-5 flex items-center justify-center gap-3 group-hover:bg-blue-800 transition-colors">
                <FiPhone className="text-xl" />
                <p className="font-bold uppercase tracking-wider text-sm">Emergency</p>
              </div>
              <div className="p-8 bg-blue-50/50">
                <h4 className="font-bold text-gray-900 mb-2">24/7 Support</h4>
                <p className="text-xl font-black text-blue-700 mb-2">
                  {garage?.formatted_phone_number || "Contact US"}
                </p>
                <p className="text-xs text-blue-600 font-bold uppercase">Fast Response Guaranteed</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= AI SUMMARY SECTION ================= */}
        <div className="max-w-7xl mx-auto px-6 py-20 mt-8">
          <div className="bg-white rounded-[40px] p-10 md:p-16 border border-gray-100 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 z-0" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-xs font-black uppercase mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Powered by AI
                </div>
                <h2 className="text-4xl font-black text-gray-900 mb-4 leading-tight">
                  What are customers <br />
                  <span className="text-blue-600">actually saying?</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Don't waste time reading hundreds of reviews. Our AI analyzes customer feedback to give you an honest summary of pros and cons.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  onClick={handleSummarize}
                  disabled={loadingSummary || !garage?.reviews}
                  className="group relative bg-blue-600 hover:bg-blue-700 text-white font-black py-5 px-10 rounded-2xl transition-all shadow-2xl shadow-blue-200 flex items-center gap-3 disabled:bg-gray-300 disabled:shadow-none overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  {loadingSummary ? (
                    <div className="animate-spin h-6 w-6 border-3 border-white border-t-transparent rounded-full" />
                  ) : (
                    <>
                      <FiClock className="text-xl" />
                      <span className="relative">Generate Summary</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {aiSummary && (
              <div className="mt-12 bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-2 h-full bg-blue-600" />
                <div className="prose prose-blue max-w-none">
                  <div className="text-gray-800 whitespace-pre-wrap leading-relaxed text-lg">
                    {aiSummary}
                  </div>
                </div>
              </div>
            )}

            {!garage?.reviews && (
              <div className="mt-12 flex items-center gap-4 text-gray-500 bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
                <FiClock className="text-2xl" />
                <p className="italic">There are no reviews yet to analyze for this garage.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default GarageDetails;
