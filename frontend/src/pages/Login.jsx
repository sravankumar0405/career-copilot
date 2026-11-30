
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const data = await loginUser({
                email,
                password
            });

            login(data.token);
            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };


    return (
        // <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-4">

        //     <div className="w-full max-w-md">

        //         {/* BRAND */}

        //         <div className="text-center mb-4">
        //             <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-600 text-white text-xl font-bold shadow-lg">
        //                 AI
        //             </div>

        //             <h1 className="text-2xl font-bold text-slate-800 mt-2">
        //                 Welcome Back
        //             </h1>

        //             <p className="text-sm text-slate-500 mt-1">
        //                 Sign in to continue your journey
        //             </p>
        //         </div>

        //         {/* LOGIN CARD */}

        // <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-7 border border-slate-200">

        //     <div className="mb-5">
        //         <h2 className="text-xl font-bold text-slate-800">
        //             Login to your account
        //         </h2>

        //         <p className="text-sm text-slate-500 mt-1">
        //             Enter your credentials below.
        //         </p>
        //     </div>

        //     <form onSubmit={handleSubmit} className="space-y-4">

        //         {/* EMAIL */}

        //         <div>
        //             <label htmlFor="email"
        //                 className="block text-sm font-semibold text-slate-700 mb-1.5">
        //                 Email Address
        //             </label>

        //             <input
        //                 id="email"
        //                 type="email"
        //                 placeholder="you@example.com"
        //                 value={email}
        //                 onChange={(e) => setEmail(e.target.value)}
        //                 required
        //                 autoComplete="email"
        //                 className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
        //             />
        //         </div>

        //         {/* PASSWORD */}

        //         <div>
        //             <label htmlFor="password"
        //                 className="block text-sm font-semibold text-slate-700 mb-1.5">
        //                 Password
        //             </label>

        //             <div className="relative">
        //                 <input
        //                     id="password"
        //                     type={showPassword ? "text" : "password"}
        //                     placeholder="Enter your password"
        //                     value={password}
        //                     onChange={(e) => setPassword(e.target.value)}
        //                     required
        //                     autoComplete="current-password"
        //                     className="w-full px-4 py-2.5 pr-20 rounded-lg border border-slate-300 bg-slate-50 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
        //                 />

        //                 <button
        //                     type="button"
        //                     onClick={() => setShowPassword(!showPassword)}
        //                     className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-indigo-600"
        //                 >
        //                     {showPassword ? "Hide" : "Show"}
        //                 </button>
        //             </div>
        //         </div>

        //         {/* ERROR */}

        //         {error && (
        //             <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
        //                 {error}
        //             </div>
        //         )}

        //         {/* LOGIN BUTTON */}

        //         <button
        //             type="submit"
        //             disabled={loading}
        //             className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60"
        //         >
        //             {loading ? "Signing in..." : "Sign In"}
        //         </button>

        //     </form>

        //     {/* SIGNUP LINK */}

        //     <div className="mt-5 text-center border-t border-slate-200 pt-4">
        //         <p className="text-sm text-slate-500">
        //             Don't have an account?{" "}
        //             <Link to="/signup"
        //                 className="text-indigo-600 font-semibold hover:text-indigo-800">
        //                 Create Account
        //             </Link>
        //         </p>
        //     </div>

        // </div>

        //         <p className="text-center text-xs text-slate-400 mt-4">
        //             Secure authentication · Your data stays protected
        //         </p>

        //     </div>
        // </div>


        <div className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center px-4 py-6">

            {/* Animated gradient background */}
            <div className="absolute inset-0 animate-gradient bg-linear-to-br from-indigo-950 via-slate-950 to-purple-950" />

            {/* Grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />

            {/* Floating orbs */}
            <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl animate-float" />

            <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-purple-500/25 blur-3xl animate-float-slow" />

            <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-float" />

            {/* Login card */}
            <div className="relative z-10 w-full max-w-md animate-fade-up">

                <div className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">

                    {/* Keep your existing login form content here */}



                    <div className="relative z-10 w-full max-w-md animate-fade-up ">

                        {/* BRAND */}
                        <div className="text-center mb-5">

                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xl font-bold shadow-lg shadow-indigo-500/30">
                                AI
                            </div>

                            <h1 className="text-2xl font-bold text-white mt-3 tracking-tight">
                                Welcome Back
                            </h1>

                            <p className="text-sm text-slate-300 mt-1">
                                Sign in to continue your journey
                            </p>
                        </div>

                        {/* LOGIN CARD */}
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-7">

                            <div className="mb-5">
                                <h2 className="text-xl font-bold text-white">
                                    Login to your account
                                </h2>

                                <p className="text-sm text-slate-300 mt-1">
                                    Enter your credentials below.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">

                                {/* EMAIL */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-semibold text-slate-200 mb-1.5"
                                    >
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
                                        className="w-full px-4 py-2.5 rounded-lg border border-white/15 bg-white/10 text-white placeholder:text-slate-400 outline-none focus:bg-white/15 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 transition duration-300"
                                    />
                                </div>

                                {/* PASSWORD */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-semibold text-slate-200 mb-1.5"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            autoComplete="current-password"
                                            className="w-full px-4 py-2.5 pr-20 rounded-lg border border-white/15 bg-white/10 text-white placeholder:text-slate-400 outline-none focus:bg-white/15 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 transition duration-300"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-indigo-300 hover:text-indigo-200 transition"
                                        >
                                            {showPassword ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>

                                {/* ERROR */}
                                {error && (
                                    <div className="bg-red-500/10 border border-red-400/30 text-red-300 text-sm p-3 rounded-lg">
                                        {error}
                                    </div>
                                )}

                                {/* LOGIN BUTTON */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold py-2.5 rounded-lg shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-indigo-500/40 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loading ? "Signing in..." : "Sign In"}
                                </button>

                            </form>

                            {/* SIGNUP LINK */}
                            <div className="mt-5 text-center border-t border-white/15 pt-4">
                                <p className="text-sm text-slate-300">
                                    Don't have an account?{" "}
                                    <Link
                                        to="/signup"
                                        className="text-indigo-300 font-semibold hover:text-white transition"
                                    >
                                        Create Account
                                    </Link>
                                </p>
                            </div>

                        </div>

                        {/* FOOTER */}
                        <p className="text-center text-xs text-slate-400 mt-5">
                            <span className="text-indigo-300">●</span>{" "}
                            Secure authentication · Your data stays protected
                        </p>

                    </div>


                </div>

            </div>
  
        </div>
    );

}

export default Login;
