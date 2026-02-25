import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiCheck, FiAlertCircle, FiLoader } from "react-icons/fi";
import { FaGoogle } from "react-icons/fa";
import { signupAsync, clearError, clearSuccess } from "../features/auth/authSlice";
import AuthLayout from "./AuthLayout";

// Password strength helper
const getStrength = (pw) => {
    if (!pw) return null;
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return [
        { label: "Weak", w: "w-1/4", color: "bg-red-500", text: "text-red-400" },
        { label: "Fair", w: "w-2/4", color: "bg-orange-400", text: "text-orange-400" },
        { label: "Good", w: "w-3/4", color: "bg-yellow-400", text: "text-yellow-400" },
        { label: "Strong", w: "w-full", color: "bg-green-500", text: "text-green-400" },
    ][s - 1] || null;
};

export default function SignUp() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, successMessage, isAuthenticated } = useSelector((s) => s.auth);

    const [form, setForm] = useState({
        fullName: "", email: "", password: "", confirmPassword: "",
    });
    const [showPw, setShowPw] = useState(false);
    const [showCpw, setShowCpw] = useState(false);
    const [touched, setTouched] = useState({});
    const [localErr, setLocalErr] = useState(null);

    const strength = getStrength(form.password);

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
        if (!form.fullName.trim()) return "Full name is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Enter a valid email.";
        if (form.password.length < 8) return "Password must be at least 8 characters.";
        if (form.password !== form.confirmPassword) return "Passwords do not match.";
        return null;
    };

    const onSubmit = (e) => {
        e.preventDefault();
        const err = validate();
        if (err) { setLocalErr(err); return; }
        const { confirmPassword, ...payload } = form;
        dispatch(signupAsync(payload));
    };

    const displayErr = localErr || error;
    const emailErr = touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    const pwErr = touched.password && form.password && form.password.length < 8;
    const cpwErr = touched.confirmPassword && form.confirmPassword && form.password !== form.confirmPassword;

    const FormField = ({ id, label, error: fieldErr, hint, children }) => (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-blue-700">{label}</label>
            {children}
            {hint && !fieldErr && <p className="text-xs text-blue-500">{hint}</p>}
            {fieldErr && (
                <p className="flex items-center gap-1 text-xs text-red-400">
                    <FiAlertCircle size={11} /> {fieldErr}
                </p>
            )}
        </div>
    );

    return (
        <AuthLayout type="signup">
            {/* Heading */}
            <h1 className="text-[28px] font-semibold text-blue-800 leading-tight">Sign up</h1>
            <p className="text-sm text-blue-500 mt-1.5 mb-8">
                Start your journey with AutoServe today.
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
                <FormField id="fullName" label="Name" error={touched.fullName && !form.fullName ? "Required" : null}>
                    <input
                        id="fullName" name="fullName" type="text" placeholder="Enter your name"
                        value={form.fullName} onChange={onChange} onBlur={onBlur}
                        className={`w-full px-4 py-2.5 rounded-lg text-sm text-neutral-900 bg-neutral-50 border outline-none placeholder-neutral-400 transition-all duration-200 focus:bg-white focus:border-neutral-900 focus:ring-1 focus:ring-neutral-200 ${touched.fullName && !form.fullName ? "border-red-300" : "border-neutral-200"}`}
                    />
                </FormField>

                <FormField id="email" label="Email" error={emailErr ? "Enter a valid email" : null}>
                    <input
                        id="email" name="email" type="email" placeholder="Enter your email"
                        value={form.email} onChange={onChange} onBlur={onBlur}
                        className={`w-full px-4 py-2.5 rounded-lg text-sm text-neutral-900 bg-neutral-50 border outline-none placeholder-neutral-400 transition-all duration-200 focus:bg-white focus:border-neutral-900 focus:ring-1 focus:ring-neutral-200 ${emailErr ? "border-red-300" : "border-neutral-200"}`}
                    />
                </FormField>

                <FormField id="password" label="Password" hint="Must be at least 8 characters" error={pwErr ? "Minimum 8 characters" : null}>
                    <div className="relative">
                        <input
                            id="password" name="password" type={showPw ? "text" : "password"} placeholder="Create a password"
                            value={form.password} onChange={onChange} onBlur={onBlur}
                            className={`w-full px-4 py-2.5 pr-10 rounded-lg text-sm text-neutral-900 bg-neutral-50 border outline-none placeholder-neutral-400 transition-all duration-200 focus:bg-white focus:border-neutral-900 focus:ring-1 focus:ring-neutral-200 ${pwErr ? "border-red-300" : "border-neutral-200"}`}
                        />
                        <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors">
                            {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                        </button>
                    </div>
                    {form.password && strength && (
                        <div className="flex items-center gap-2 mt-1.5">
                            <div className="flex-1 h-1 rounded-full bg-neutral-100 overflow-hidden">
                                <div className={`h-full rounded-full transition-all duration-300 ${strength.w} ${strength.color}`} />
                            </div>
                            <span className={`text-[10px] font-semibold ${strength.text}`}>{strength.label}</span>
                        </div>
                    )}
                </FormField>

                <FormField id="confirmPassword" label="Confirm Password" error={cpwErr ? "Passwords do not match" : null}>
                    <div className="relative">
                        <input
                            id="confirmPassword" name="confirmPassword" type={showCpw ? "text" : "password"} placeholder="Repeat your password"
                            value={form.confirmPassword} onChange={onChange} onBlur={onBlur}
                            className={`w-full px-4 py-2.5 pr-10 rounded-lg text-sm text-neutral-900 bg-neutral-50 border outline-none placeholder-neutral-400 transition-all duration-200 focus:bg-white focus:border-neutral-900 focus:ring-1 focus:ring-neutral-200 ${cpwErr ? "border-red-300" : "border-neutral-200"}`}
                        />
                        <button type="button" onClick={() => setShowCpw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors">
                            {showCpw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                        </button>
                    </div>
                </FormField>

                <button type="submit" disabled={loading} className="w-full py-2.5 mt-1 rounded-lg font-semibold text-sm bg-blue-700 text-white hover:bg-blue-900 active:scale-[.98] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer">
                    {loading ? <><FiLoader size={15} className="animate-spin" /> Creating account…</> : "Get started"}
                </button>

                <button type="button" className="w-full py-2.5 rounded-lg text-sm font-medium bg-white border border-neutral-200 text-blue-700 hover:bg-neutral-50 transition-all flex items-center justify-center gap-2.5 shadow-sm cursor-pointer">
                    <FaGoogle size={15} /> Sign up with Google
                </button>
            </form>

            {/* Login link */}
            <p className="text-center text-sm text-neutral-500 mt-6">
                Already have an account? <Link to="/login" className="text-blue-700 font-semibold hover:underline underline-offset-2 transition-all">Log in</Link>
            </p>
        </AuthLayout>
    );
}
