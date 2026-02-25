import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    FiCamera, FiMail, FiUser, FiPhone, FiTruck,
    FiCalendar, FiArrowLeft, FiLoader, FiCheckCircle,
    FiActivity, FiTag, FiBriefcase
} from "react-icons/fi";
import { Link } from "react-router-dom";
import {
    updateProfileImageAsync,
    updateProfileAsync,
    clearSuccess,
    clearError
} from "../features/auth/authSlice";

export default function Dashboard() {
    const dispatch = useDispatch();
    const { user, loading, successMessage, error } = useSelector((state) => state.auth);
    const fileInputRef = useRef(null);
    const [uploadLoading, setUploadLoading] = useState(false);

    // Form states
    const [fullName, setFullName] = useState(user?.fullName || "");
    const [phone, setPhone] = useState(user?.phone || "");
    const [vehicleDetails, setVehicleDetails] = useState({
        brand: user?.vehicles?.[0]?.brand || "",
        model: user?.vehicles?.[0]?.model || "",
        year: user?.vehicles?.[0]?.year || "",
        licensePlate: user?.vehicles?.[0]?.licensePlate || "",
        vehicleType: user?.vehicles?.[0]?.vehicleType || "Car",
        color: user?.vehicles?.[0]?.color || ""
    });

    useEffect(() => {
        if (user) {
            setFullName(user.fullName || "");
            setPhone(user.phone || "");
            if (user.vehicles && user.vehicles.length > 0) {
                setVehicleDetails({
                    brand: user.vehicles[0].brand || "",
                    model: user.vehicles[0].model || "",
                    year: user.vehicles[0].year || "",
                    licensePlate: user.vehicles[0].licensePlate || "",
                    vehicleType: user.vehicles[0].vehicleType || "Car",
                    color: user.vehicles[0].color || ""
                });
            }
        }
    }, [user]);

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        dispatch(clearError());
        dispatch(clearSuccess());

        if (file.size > 5 * 1024 * 1024) {
            alert("File is too large (max 5MB)");
            return;
        }

        setUploadLoading(true);
        try {
            await dispatch(updateProfileImageAsync(file)).unwrap();
        } catch (err) {
            console.error("Upload failed", err);
        } finally {
            setUploadLoading(false);
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        dispatch(clearError());
        dispatch(clearSuccess());

        try {
            await dispatch(updateProfileAsync({
                fullName,
                phone,
                vehicleDetails
            })).unwrap();
        } catch (err) {
            console.error("Update failed", err);
        }
    };

    const handleVehicleChange = (e) => {
        const { name, value } = e.target;
        setVehicleDetails(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen bg-[#fafafb] font-sans pb-20 pt-10">
            <main className="max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-4 group font-medium">
                            <FiArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                            <span>Return to Homepage</span>
                        </Link>
                        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Account <span className="text-blue-600">Overview</span></h1>
                        <p className="text-slate-500 mt-1 text-lg">Manage your personal identity and vehicle fleet.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* --- Left Column: Profile Card --- */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-10 flex flex-col items-center text-center sticky top-10">
                            <div className="relative group">
                                <div className="w-44 h-44 rounded-full overflow-hidden border-[6px] border-slate-50 shadow-xl bg-slate-100 flex items-center justify-center transition-all duration-500 group-hover:border-blue-100">
                                    {user?.profileImage ? (
                                        <img
                                            src={user.profileImage}
                                            alt="Profile"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <FiUser size={80} className="text-slate-300" />
                                    )}
                                    {uploadLoading && (
                                        <div className="absolute inset-0 bg-white/70 backdrop-blur-md flex items-center justify-center">
                                            <FiLoader size={40} className="text-blue-600 animate-spin" />
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={uploadLoading}
                                    className="absolute bottom-2 right-2 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl hover:bg-slate-900 transition-all active:scale-90 border-4 border-white"
                                    title="Upload Photo"
                                >
                                    <FiCamera size={22} />
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageChange}
                                    className="hidden"
                                    accept="image/*"
                                />
                            </div>

                            <div className="mt-8 space-y-2">
                                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{user?.fullName}</h2>
                                <div className="flex items-center justify-center gap-2 text-slate-500 font-bold bg-slate-50 py-2 px-4 rounded-2xl border border-slate-100 italic">
                                    <FiMail className="shrink-0 text-blue-500" />
                                    <span className="truncate max-w-[200px]">{user?.email}</span>
                                </div>
                                <div className="mt-6 flex justify-center gap-3">
                                    <div className="flex flex-col items-center px-6 py-3 bg-blue-50 rounded-2xl border border-blue-100">
                                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Bookings</span>
                                        <span className="text-xl font-black text-blue-700">08</span>
                                    </div>
                                    <div className="flex flex-col items-center px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Vehicles</span>
                                        <span className="text-xl font-black text-slate-700">{user?.vehicles?.length || 0}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- Right Column: Forms --- */}
                    <div className="lg:col-span-8 space-y-10">
                        {/* Status Message */}
                        {(successMessage || error) && (
                            <div className={`p-6 rounded-[2rem] border-2 animate-in fade-in slide-in-from-top-4 flex items-center gap-4 ${successMessage ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'
                                }`}>
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${successMessage ? 'bg-emerald-500' : 'bg-rose-500'} text-white shadow-lg`}>
                                    {successMessage ? <FiCheckCircle size={24} /> : <FiActivity size={24} />}
                                </div>
                                <span className="text-lg font-bold">{successMessage || error}</span>
                            </div>
                        )}

                        <form onSubmit={handleUpdateProfile} className="space-y-10">
                            {/* Section 1: Contact Details */}
                            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 p-10">
                                <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-4">
                                    <span className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center"><FiUser /></span>
                                    Contact & Identity
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Identity</label>
                                        <div className="relative group">
                                            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                className="w-full pl-12 pr-4 py-5 rounded-2xl bg-slate-50 border-2 border-slate-50 focus:bg-white focus:border-blue-500 outline-none transition-all text-sm font-bold placeholder:text-slate-300"
                                                placeholder="e.g. Alexander Pierce"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Secure Line</label>
                                        <div className="relative group">
                                            <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="w-full pl-12 pr-4 py-5 rounded-2xl bg-slate-50 border-2 border-slate-50 focus:bg-white focus:border-blue-500 outline-none transition-all text-sm font-bold placeholder:text-slate-300"
                                                placeholder="+ (Country) Phone Number"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: Vehicle Details with BACKROUND IMAGE */}
                            <div className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-900/10">
                                {/* Background Car Image Layer */}
                                <div className="absolute inset-0">
                                    <img
                                        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000"
                                        alt="Modern Car"
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />
                                    {/* Glassmorphism Dark Overlay */}
                                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] transition-all duration-500 group-hover:bg-slate-900/50" />
                                </div>

                                <div className="relative p-10 md:p-12">
                                    <h3 className="text-3xl font-black text-white mb-2 flex items-center gap-4">
                                        <span className="w-12 h-12 bg-white/10 backdrop-blur-md text-blue-400 rounded-2xl flex items-center justify-center border border-white/20"><FiTruck /></span>
                                        Vehicle Specs
                                    </h3>
                                    <p className="text-blue-100/70 font-medium mb-10 ml-16">Enter your machine details for precision care.</p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                                        {[
                                            { label: 'Brand', name: 'brand', icon: <FiTag />, placeholder: 'e.g. Porsche' },
                                            { label: 'Model', name: 'model', icon: <FiBriefcase />, placeholder: 'e.g. Taycan' },
                                            { label: 'Manufacture Year', name: 'year', icon: <FiCalendar />, placeholder: 'e.g. 2024' },
                                            { label: 'License Plate', name: 'licensePlate', icon: <FiActivity />, placeholder: 'e.g. SPEED-1' },
                                        ].map((field) => (
                                            <div key={field.name} className="space-y-3">
                                                <label className="text-[10px] font-black text-blue-200 uppercase tracking-[0.3em] ml-1 opacity-80">{field.label}</label>
                                                <div className="relative group/input">
                                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-300 group-focus-within/input:text-white transition-colors">{field.icon}</span>
                                                    <input
                                                        type="text"
                                                        name={field.name}
                                                        value={vehicleDetails[field.name]}
                                                        onChange={handleVehicleChange}
                                                        className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-white/5 backdrop-blur-xl border-2 border-white/10 text-white focus:bg-white/10 focus:border-blue-400/50 outline-none transition-all text-sm font-bold placeholder:text-white/20"
                                                        placeholder={field.placeholder}
                                                    />
                                                </div>
                                            </div>
                                        ))}

                                        <div className="space-y-4 md:col-span-2">
                                            <label className="text-[10px] font-black text-blue-200 uppercase tracking-[0.3em] ml-1 opacity-80">Machine Classification</label>
                                            <div className="flex flex-wrap gap-4">
                                                {["Car", "Bike", "Truck", "SUV"].map((type) => (
                                                    <button
                                                        key={type}
                                                        type="button"
                                                        onClick={() => setVehicleDetails(prev => ({ ...prev, vehicleType: type }))}
                                                        className={`px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest border-2 transition-all duration-300 ${vehicleDetails.vehicleType === type
                                                                ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-500/40 transform -translate-y-1'
                                                                : 'bg-white/5 backdrop-blur-md border-white/10 text-blue-100 hover:border-white/30'
                                                            }`}
                                                    >
                                                        {type}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-16 py-6 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.25em] flex items-center gap-4 hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-500/30 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {loading ? <FiLoader className="animate-spin text-xl" /> : <FiCheckCircle className="text-xl" />}
                                    Sync Account Data
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
