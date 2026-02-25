import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa6";
import loginBg from "../assets/Images/Login1.png";

export default function AuthLayout({ children, type = "signup" }) {
    const isLogin = type === "login";

    return (
        <div className="min-h-screen flex bg-white">
            {/* LEFT PANEL (Form Section) */}
            <div className="relative w-full lg:w-[48%] flex flex-col justify-between
                      px-8 sm:px-14 lg:px-16 xl:px-24 py-10 bg-white">

                {/* Brand */}
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-blue-700 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">A</span>
                    </div>
                    <span className="text-blue-700 text-sm font-semibold tracking-wide">AutoServe</span>
                </div>

                {/* Dynamic Form Content */}
                <div className="flex-1 flex flex-col justify-center max-w-md mt-8 mb-8">
                    {children}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>© AutoServe 2025</span>
                    <a href="mailto:support@autoserve.com" className="hover:text-neutral-600 transition-colors">
                        support@autoserve.com
                    </a>
                </div>
            </div>

            {/* ━━━━━━ RIGHT PANEL (Shared Image Section) ━━━━━━━━━━━━━━ */}
            <div className="hidden lg:block lg:w-[52%] relative">
                <img
                    src={loginBg}
                    alt="Vehicle service"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-transparent w-24" />

                {/* Testimonial card */}
                <div className="absolute bottom-8 right-8 left-8
                        bg-black/50 backdrop-blur-lg border border-white/10
                        rounded-2xl p-5 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${isLogin ? 'from-blue-400 to-indigo-500' : 'from-amber-400 to-orange-500'}
                            flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                            {isLogin ? "MK" : "RS"}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white font-semibold text-sm">
                                {isLogin ? "Manoj Kumar" : "Rajesh Sharma"}
                            </p>
                            <p className="text-neutral-400 text-xs">
                                {isLogin ? "Fleet Manager, Jaffna" : "Vehicle Owner, Inuvil"}
                            </p>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-white text-sm font-semibold">5.0</span>
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} size={11} className="text-amber-400" />
                                ))}
                            </div>
                        </div>
                    </div>
                    <p className="text-neutral-300 text-sm leading-relaxed">
                        {isLogin
                            ? "“Handling multiple vehicles was a nightmare until I found AutoServe. The AI-driven insights and quick garage booking have streamlined our entire maintenance process.”"
                            : "“AutoServe made it incredibly easy to find a reliable garage near me. The AI diagnosis feature saved me time and money. Highly recommended for every vehicle owner!”"
                        }
                    </p>
                </div>
            </div>
        </div>
    );
}
