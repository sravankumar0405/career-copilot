import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        try {
            setLoading(true);

            const data = await registerUser({
                name,
                email,
                password
            });

            setSuccess(
                data.message || "Account created successfully!"
            );

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    
return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-3">

        <div className="w-full max-w-md">

            {/* BRAND */}

            <div className="text-center mb-3">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white text-lg font-bold shadow-lg">
                    AI
                </div>

                <h1 className="text-2xl font-bold text-slate-800 mt-2">
                    Create Your Account
                </h1>

                <p className="text-sm text-slate-500 mt-1">
                    Start your interview preparation journey
                </p>
            </div>

            {/* SIGNUP CARD */}

            <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-6 border border-slate-200">

                <div className="mb-4">
                    <h2 className="text-xl font-bold text-slate-800">
                        Sign Up
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Create an account to get started.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">

                    {/* NAME */}

                    <div>
                        <label htmlFor="name"
                            className="block text-sm font-semibold text-slate-700 mb-1">
                            Full Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            autoComplete="name"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                        />
                    </div>

                    {/* EMAIL */}

                    <div>
                        <label htmlFor="email"
                            className="block text-sm font-semibold text-slate-700 mb-1">
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                        />
                    </div>

                    {/* PASSWORD */}

                    <div>
                        <label htmlFor="password"
                            className="block text-sm font-semibold text-slate-700 mb-1">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="new-password"
                                className="w-full px-4 py-2.5 pr-20 rounded-lg border border-slate-300 bg-slate-50 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-indigo-600"
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    {/* CONFIRM PASSWORD */}

                    <div>
                        <label htmlFor="confirmPassword"
                            className="block text-sm font-semibold text-slate-700 mb-1">
                            Confirm Password
                        </label>

                        <input
                            id="confirmPassword"
                            type={showPassword ? "text" : "password"}
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            autoComplete="new-password"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                        />
                    </div>

                    {/* ERROR */}

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-2.5 rounded-lg">
                            {error}
                        </div>
                    )}

                    {/* SUCCESS */}

                    {success && (
                        <div className="bg-green-50 border border-green-200 text-green-700 text-sm p-2.5 rounded-lg">
                            {success}
                        </div>
                    )}

                    {/* SIGNUP BUTTON */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                {/* LOGIN LINK */}

                <div className="mt-4 text-center border-t border-slate-200 pt-3">
                    <p className="text-sm text-slate-500">
                        Already have an account?{" "}
                        <Link to="/"
                            className="text-indigo-600 font-semibold hover:text-indigo-800">
                            Sign In
                        </Link>
                    </p>
                </div>

            </div>

        </div>
    </div>
);

}

export default Signup;
