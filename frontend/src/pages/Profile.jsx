import { useEffect, useState } from "react";

import {
    getProfile,
    updateProfile
} from "../services/ProfileService";

function Profile() {

    const [profile, setProfile] = useState({
        name: "",
        targetRole: "",
        experience: "",
        skills: ""
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Fetch existing profile
    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const response = await getProfile();

                console.log(response);                

                // Adjust this depending on your API response structure
                const user = response.user || response;

                setProfile({
                    name: user.name || "",
                    targetRole: user.targetRole || "",
                    experience: user.experience || "",
                    skills: user.skills || ""
                });

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Unable to load profile."
                );

            } finally {

                setFetching(false);

            }

        };

        fetchProfile();

    }, []);

    // Handle input changes
    const handleChange = (event) => {

        const { name, value } = event.target;

        setProfile((prev) => ({
            ...prev,
            [name]: value
        }));

    };

    // Update profile
    const handleUpdate = async (event) => {

        event.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {

            const response = await updateProfile(profile);

            setMessage(
                response.message || "Profile updated successfully!"
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to update profile."
            );

        } finally {

            setLoading(false);

        }

    };

    if (fetching) {

        return (
            <div className="flex items-center justify-center min-h-[60vh]">

                <div className="text-center">

                    <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

                    <p className="text-gray-500 mt-4">
                        Loading your profile...
                    </p>

                </div>

            </div>
        );

    }

    return (

        <div className="max-w-5xl mx-auto space-y-6">

            {/* Page Header */}
            <div>

                <h1 className="text-3xl font-bold text-slate-800">
                    My Profile
                </h1>

                <p className="text-slate-500 mt-2">
                    Manage your personal information and career preferences.
                </p>

            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

                {/* Card Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8">

                    <div className="flex items-center gap-5">

                        <div className="w-20 h-20 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-white text-3xl font-bold shadow-lg">

                            {profile.name
                                ? profile.name.charAt(0).toUpperCase()
                                : "U"
                            }

                        </div>

                        <div>

                            <h2 className="text-2xl font-bold text-white">
                                {profile.name || "Your Name"}
                            </h2>

                            <p className="text-indigo-100 mt-1">
                                {profile.targetRole || "Your Career Goal"}
                            </p>

                        </div>

                    </div>

                </div>

                {/* Form Section */}
                <form
                    onSubmit={handleUpdate}
                    className="p-8 space-y-6"
                >

                    <div>

                        <h3 className="text-xl font-semibold text-slate-800">
                            Personal Information
                        </h3>

                        <p className="text-sm text-slate-500 mt-1">
                            Update your profile and professional details.
                        </p>

                    </div>

                    {/* Success Message */}
                    {message && (

                        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                            {message}
                        </div>

                    )}

                    {/* Error Message */}
                    {error && (

                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>

                    )}

                    {/* Input Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Name */}
                        <div>

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                            />

                        </div>

                        {/* Target Role */}
                        <div>

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Target Role
                            </label>

                            <input
                                type="text"
                                name="targetRole"
                                value={profile.targetRole}
                                onChange={handleChange}
                                placeholder="e.g. MERN Stack Developer"
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                            />

                        </div>

                        {/* Experience */}
                        <div>

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Experience
                            </label>

                            <input
                                type="text"
                                name="experience"
                                value={profile.experience}
                                onChange={handleChange}
                                placeholder="e.g. Fresher / 1 Year"
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                            />

                        </div>

                    </div>

                    {/* Skills */}
                    <div>

                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Technical Skills
                        </label>

                        <textarea
                            name="skills"
                            value={profile.skills}
                            onChange={handleChange}
                            placeholder="e.g. HTML, CSS, JavaScript, React, Node.js, Express, MongoDB..."
                            rows="5"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 resize-none"
                        />

                        <p className="text-xs text-slate-400 mt-2">
                            Add your technical skills separated by commas.
                        </p>

                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end pt-4 border-t border-slate-100">

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
                        >

                            {loading ? (

                                <>
                                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Updating...
                                </>

                            ) : (

                                <>
                                    Save Changes
                                </>

                            )}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default Profile;
