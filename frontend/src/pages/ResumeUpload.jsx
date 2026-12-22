
import { useRef, useState } from "react";

import {
    UploadCloud,
    FileText,
    File,
    X,
    CheckCircle2,
    Sparkles,
    ShieldCheck,
    FileCheck,
    BrainCircuit,
    Loader2,
    ArrowRight,
    CloudUpload,
    Target
} from "lucide-react";

import { uploadResume } from "../services/resumeService";

function ResumeUpload() {

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const fileInputRef = useRef(null);

    const MAX_SIZE = 5 * 1024 * 1024;

    const validateFile = (selectedFile) => {

        setError("");
        setSuccess(false);

        if (!selectedFile) return false;

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        if (!allowedTypes.includes(selectedFile.type)) {

            setError("Only PDF, DOC and DOCX files are allowed.");

            return false;
        }

        if (selectedFile.size > MAX_SIZE) {

            setError("File size must be less than 5MB.");

            return false;
        }

        setFile(selectedFile);

        return true;
    };

    const handleFileChange = (e) => {

        const selectedFile = e.target.files[0];

        validateFile(selectedFile);

        // Allows selecting the same file again
        e.target.value = "";
    };

    const handleDrop = (e) => {

        e.preventDefault();

        setDragging(false);

        const droppedFile = e.dataTransfer.files[0];

        validateFile(droppedFile);
    };

    const handleUpload = async () => {

        if (!file) {

            setError("Please select your resume first.");

            return;
        }

        try {

            setLoading(true);

            setError("");
            setSuccess(false);

            const data = await uploadResume(file);

            console.log(data);

            setSuccess(true);

            setFile(null);

        } catch (error) {

            console.log(error);

            setError(
                error.response?.data?.message ||
                "Resume upload failed. Please try again."
            );

        } finally {

            setLoading(false);
        }
    };

    const removeFile = () => {

        setFile(null);
        setError("");
        setSuccess(false);
    };

    const formatFileSize = (bytes) => {

        if (bytes < 1024) {
            return bytes + " Bytes";
        }

        return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    };

    return (

        <div className="min-h-screen bg-[#f8faff]">

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">

                {/* HERO SECTION */}

                <div className="text-center max-w-2xl mx-auto mb-10">

                    <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">

                        <Sparkles size={16} />

                        AI POWERED RESUME ANALYZER

                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">

                        Upload Your

                        <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">

                            Resume & Unlock Your Potential

                        </span>

                    </h1>

                    <p className="text-slate-500 mt-5 leading-relaxed text-sm sm:text-base">

                        Let AI analyze your resume, evaluate your ATS score,
                        identify missing skills and help you get closer
                        to your dream job.

                    </p>

                </div>


                {/* MAIN UPLOAD CARD */}

                <div className="max-w-3xl mx-auto">

                    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-indigo-100/40 overflow-hidden">

                        {/* CARD HEADER */}

                        <div className="px-6 sm:px-10 pt-8 pb-6">

                            <div className="flex items-center gap-3">

                                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">

                                    <FileCheck size={25} />

                                </div>

                                <div>

                                    <h2 className="text-xl font-bold text-slate-800">

                                        Upload your resume

                                    </h2>

                                    <p className="text-sm text-slate-400 mt-1">

                                        Start your AI career analysis

                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* DROP ZONE */}

                        <div className="px-6 sm:px-10 pb-8">

                            <div
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragging(true);
                                }}

                                onDragLeave={() => {
                                    setDragging(false);
                                }}

                                onDrop={handleDrop}

                                onClick={() => {
                                    if (!loading) {
                                        fileInputRef.current?.click();
                                    }
                                }}

                                className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
                                    dragging
                                        ? "border-indigo-500 bg-indigo-50 scale-[1.01]"
                                        : file
                                        ? "border-emerald-400 bg-emerald-50/40"
                                        : "border-slate-300 bg-slate-50 hover:bg-indigo-50/50 hover:border-indigo-400"
                                }`}
                            >

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    className="hidden"
                                    onChange={handleFileChange}
                                    disabled={loading}
                                />

                                <div className="flex flex-col items-center">

                                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-5 transition ${
                                        file
                                            ? "bg-emerald-100 text-emerald-600"
                                            : "bg-indigo-100 text-indigo-600"
                                    }`}>

                                        {file ? (
                                            <FileCheck size={38} />
                                        ) : (
                                            <CloudUpload size={40} />
                                        )}

                                    </div>

                                    <h3 className="text-lg sm:text-xl font-bold text-slate-800">

                                        {file
                                            ? "Your resume is ready!"
                                            : "Drag & drop your resume here"
                                        }

                                    </h3>

                                    <p className="text-slate-400 text-sm mt-2">

                                        {file
                                            ? "Your file has been selected successfully."
                                            : "or click below to browse your files"
                                        }

                                    </p>

                                    {!file && (

                                        <button
                                            type="button"
                                            className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5"
                                        >

                                            Browse Files

                                        </button>

                                    )}

                                </div>

                            </div>


                            {/* SELECTED FILE */}

                            {file && (

                                <div className="mt-5 p-4 border border-emerald-200 bg-emerald-50/50 rounded-2xl animate-[fadeIn_0.3s_ease-out]">

                                    <div className="flex items-center gap-3">

                                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-emerald-600 shadow-sm">

                                            <FileText size={25} />

                                        </div>

                                        <div className="flex-1 min-w-0">

                                            <p className="font-semibold text-slate-800 text-sm truncate">

                                                {file.name}

                                            </p>

                                            <p className="text-xs text-slate-500 mt-1">

                                                {formatFileSize(file.size)} · {file.name.split(".").pop().toUpperCase()}

                                            </p>

                                        </div>

                                        <CheckCircle2
                                            size={22}
                                            className="text-emerald-500 shrink-0"
                                        />

                                        <button
                                            type="button"
                                            onClick={removeFile}
                                            disabled={loading}
                                            className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                                        >

                                            <X size={19} />

                                        </button>

                                    </div>

                                </div>

                            )}


                            {/* ERROR MESSAGE */}

                            {error && (

                                <div className="mt-5 flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">

                                    <X size={18} />

                                    {error}

                                </div>

                            )}


                            {/* SUCCESS MESSAGE */}

                            {success && (

                                <div className="mt-5 flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm">

                                    <CheckCircle2 size={19} />

                                    Resume uploaded successfully!

                                </div>

                            )}


                            {/* UPLOAD BUTTON */}

                            <button

                                onClick={handleUpload}

                                disabled={!file || loading}

                                className="w-full mt-7 flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl shadow-lg shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-0.5 disabled:hover:translate-y-0"

                            >

                                {loading ? (

                                    <>
                                        <Loader2
                                            size={20}
                                            className="animate-spin"
                                        />

                                        Uploading Resume...

                                    </>

                                ) : (

                                    <>
                                        <UploadCloud size={20} />

                                        Upload Resume

                                        <ArrowRight size={19} />

                                    </>

                                )}

                            </button>

                            <p className="text-center text-xs text-slate-400 mt-4">

                                Maximum file size: 5MB

                            </p>

                        </div>

                    </div>


                    {/* FEATURES SECTION */}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">

                        <div className="bg-white border border-slate-100 rounded-2xl p-5 text-center hover:shadow-lg transition">

                            <div className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mx-auto">

                                <BrainCircuit size={23} />

                            </div>

                            <h3 className="font-bold text-slate-800 mt-4 text-sm">

                                AI Resume Analysis

                            </h3>

                            <p className="text-xs text-slate-400 mt-2 leading-relaxed">

                                Get intelligent feedback on your resume.

                            </p>

                        </div>


                        <div className="bg-white border border-slate-100 rounded-2xl p-5 text-center hover:shadow-lg transition">

                            <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto">

                                <Target size={23} />

                            </div>

                            <h3 className="font-bold text-slate-800 mt-4 text-sm">

                                ATS Score

                            </h3>

                            <p className="text-xs text-slate-400 mt-2 leading-relaxed">

                                Understand how ATS-friendly your resume is.

                            </p>

                        </div>


                        <div className="bg-white border border-slate-100 rounded-2xl p-5 text-center hover:shadow-lg transition">

                            <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mx-auto">

                                <ShieldCheck size={23} />

                            </div>

                            <h3 className="font-bold text-slate-800 mt-4 text-sm">

                                Secure Upload

                            </h3>

                            <p className="text-xs text-slate-400 mt-2 leading-relaxed">

                                Your resume is uploaded securely to your account.

                            </p>

                        </div>

                    </div>


                    {/* BOTTOM INFORMATION */}

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-8 text-xs text-slate-400">

                        <div className="flex items-center gap-2">

                            <FileText size={15} />

                            PDF, DOC, DOCX

                        </div>

                        <span className="hidden sm:block">•</span>

                        <div className="flex items-center gap-2">

                            <ShieldCheck size={15} />

                            Private & Secure

                        </div>

                        <span className="hidden sm:block">•</span>

                        <div className="flex items-center gap-2">

                            <CheckCircle2 size={15} />

                            Maximum 5MB

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default ResumeUpload;
