import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiCheck, FiAlertCircle, FiLoader } from "react-icons/fi";
import { FaGoogle } from "react-icons/fa";
import { loginAsync, clearError, clearSuccess } from "../features/auth/authSlice";
import AuthLayout from "./AuthLayout";

export default function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, successMessage, isAuthenticated } = useSelector((s) => s.auth);

    const [form, setForm] = useState({ email: "", password: "" });
    const [showPw, setShowPw] = useState(false);
    const [touched, setTouched] = useState({});
    const [localErr, setLocalErr] = useState(null);

    useEffect(() => { if (isAuthenticated) navigate("/"); }, [isAuthenticated, navigate]);
    useEffect(() => {
        if (successMessage) {
            const t = setTimeout(() => { dispatch(clearSuccess()); navigate("/"); }, 2000);
            return () => clearTimeout(t);
        }
    }, [successMessage, dispatch, navigate]);
    useEffect(() => () => dispatch(clearError()), [dispatch]);

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
        if (localErr) setLocalErr(null);
        if (error) dispatch(clearError());
    };

    const onBlur = (e) => setTouched((p) => ({ ...p, [e.target.name]: true }));

    const validate = () => {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Enter a valid email.";
        if (!form.password) return "Password is required.";
        return null;
    };

    const onSubmit = (e) => {
        e.preventDefault();
        const err = validate();
        if (err) { setLocalErr(err); return; }
        dispatch(loginAsync(form));
    };

    const displayErr = localErr || error;

    const FormField = ({ id, label, error: fieldErr, children }) => (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-blue-700">{label}</label>
            {children}
            {fieldErr && (
                <p className="flex items-center gap-1 text-xs text-red-400">
                    <FiAlertCircle size={11} /> {fieldErr}
                </p>
            )}
        </div>
    );

    return (
        <AuthLayout type="login">
            {/* Heading */}
            <h1 className="text-[28px] font-semibold text-blue-800 leading-tight">Log in</h1>
            <p className="text-sm text-blue-500 mt-1.5 mb-8">
                Welcome back! Please enter your details.
            </p>

            {/* Alerts */}
            {successMessage && (
                <div className="mb-5 flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm animate-fade-in">
                    <FiCheck size={14} /> {successMessage}
                </div>
            )}
            {displayErr && (
                <div className="mb-5 flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm animate-fade-in">
                    <FiAlertCircle size={14} /> {displayErr}
                </div>
            )}

            {/* Form */}
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <FormField id="email" label="Email" error={touched.email && !form.email ? "Required" : null}>
                    <input
                        id="email" name="email" type="email" placeholder="Enter your email"
                        value={form.email} onChange={onChange} onBlur={onBlur}
                        className={`w-full px-4 py-2.5 rounded-lg text-sm text-blue-800 bg-neutral-50 border outline-none placeholder-neutral-400 transition-all duration-200 focus:bg-white focus:border-neutral-900 focus:ring-1 focus:ring-neutral-200 ${touched.email && !form.email ? "border-red-300" : "border-neutral-200"}`}
                    />
                </FormField>

                <FormField id="password" label="Password">
                    <div className="relative">
                        <input
                            id="password" name="password" type={showPw ? "text" : "password"} placeholder="••••••••"
                            value={form.password} onChange={onChange} onBlur={onBlur}
                            className="w-full px-4 py-2.5 pr-10 rounded-lg text-sm text-blue-800 bg-neutral-50 border border-neutral-200 outline-none placeholder-neutral-400 transition-all duration-200 focus:bg-white focus:border-neutral-900 focus:ring-1 focus:ring-neutral-200"
                        />
                        <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors">
                            {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                        </button>
                    </div>
                </FormField>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-end">
                    <a href="#" className="text-xs text-blue-400 font-semibold hover:underline underline-offset-2">Forgot password?</a>
                </div>

                {/* Submit */}
                <button type="submit" disabled={loading} className="w-full py-2.5 mt-1 rounded-lg font-semibold text-sm bg-blue-700 text-white hover:bg-blue-900 active:scale-[.98] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm">
                    {loading ? <><FiLoader size={15} className="animate-spin" /> Logging in…</> : "Log in"}
                </button>

                {/* Google */}
                <button type="button" className="w-full py-2.5 rounded-lg text-sm font-medium bg-white border border-neutral-200 text-blue-700 hover:bg-neutral-50 transition-all flex items-center justify-center gap-2.5 shadow-sm cursor-pointer">
                    <FaGoogle size={15} /> Log in with Google
                </button>
            </form>

            {/* Signup link */}
            <p className="text-center text-sm text-blue-500 mt-6">
                Don't have an account? <Link to="/signup" className="text-blue-700 font-semibold hover:underline underline-offset-2 transition-all">Sign up</Link>
            </p>
        </AuthLayout>
    );
}
