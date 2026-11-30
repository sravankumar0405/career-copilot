// import { useEffect, useState } from "react";
// import { deleteResume, getMyResumes } from "../services/resumeService";
// import { Link } from "react-router-dom";

// function MyResumes() {
//   const [resumes, setResumes] = useState([]);

//   useEffect(() => {
//     const fetchResumes = async () => {
//       const data = await getMyResumes();

//       setResumes(data.resumes);
//     };

//     fetchResumes();
//   }, []);

//   const handleDelete = async (id) => {
//     await deleteResume(id);

//     setResumes(resumes.filter((resume) => resume._id !== id));
//   };

//   return (
//     <div className="min-h-screen flex flex-col gap-6 justify-center items-center bg-gray-100 p-4">
//       <h1 className="text-4xl font-semibold text-black-700">MY RESUMES</h1>

//       {resumes.map((resume) => (
//         <div
//           className="max-w-6xl mx-auto rounded-lg bg-white p-8"
//           key={resume._id}
//         >
//           <h3 className="uppercase text-md my-3">{resume.fileName}</h3>

//           <div className="flex gap-4">
//             <button className="cursor-pointer bg-blue-600 text-white px-4 py-1 rounded-md mt-5 hover:bg-blue-700">
//               <a
//                 href={`http://localhost:5000/${resume.filePath}`}
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 View Resume
//               </a>
//             </button>

//             <button className="cursor-pointer bg-blue-600 text-white px-4 py-1 rounded-md mt-5 hover:bg-blue-700">
//               <Link to={`/resume-analysis/${resume._id}`}>Analyze Resume</Link>
//             </button>

//             <button className="cursor-pointer bg-blue-600 text-white px-4 py-1 rounded-md mt-5 hover:bg-blue-700">
//               <Link
//          
//                 to={`/jobMatch/${resume._id}`}
//               >
//                 Analyzing Match
//               </Link>
//             </button>

//             <Link
//               to={`/mock-interview/${resume._id}`}
//               className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
//             >
//               Mock Interview
//             </Link>

//             <button
//               className="cursor-pointer bg-blue-600 text-white px-4 py-1 rounded-md mt-5 hover:bg-blue-700 "
//               onClick={() => handleDelete(resume._id)}
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default MyResumes;



import { useEffect, useState } from "react";
import { deleteResume, getMyResumes } from "../services/resumeService";
import { Link } from "react-router-dom";

function MyResumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const data = await getMyResumes();
        setResumes(data.resumes || []);
      } catch (error) {
        console.error("Failed to fetch resumes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      await deleteResume(id);

      setResumes((prevResumes) =>
        prevResumes.filter((resume) => resume._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete resume:", error);
      alert("Unable to delete resume. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">

      {/* Page Header */}
      <div className="mx-auto mb-10 max-w-6xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
          Dashboard
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          My Resumes
        </h1>

        <p className="mt-3 text-sm text-slate-500 sm:text-base">
          Manage your uploaded resumes, analyze your skills, and prepare for
          your next interview.
        </p>

        <div className="mt-6 h-1 w-16 rounded-full bg-blue-600"></div>
      </div>

      {/* Resume List */}
      <div className="mx-auto max-w-6xl">

        {loading ? (
          <div className="py-20 text-center">
            <p className="text-sm font-medium text-slate-500">
              Loading your resumes...
            </p>
          </div>
        ) : resumes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              📄
            </div>

            <h2 className="text-xl font-semibold text-slate-800">
              No resumes uploaded yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Upload your first resume to start analyzing your skills.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Uploaded Resumes
              </h2>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                {resumes.length} {resumes.length === 1 ? "Resume" : "Resumes"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {resumes.map((resume) => (
                <div
                  key={resume._id}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  {/* Card Header */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-2xl">
                      📄
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3
                        className="truncate text-base font-semibold text-slate-800"
                        title={resume.fileName}
                      >
                        {resume.fileName}
                      </h3>

                      <p className="mt-1 text-xs text-slate-400">
                        Uploaded Resume
                      </p>
                    </div>

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                      Available
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-6 border-t border-slate-100"></div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <a
                      href={`http://localhost:5000/${resume.filePath}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      <span>👁️</span>
                      View Resume
                    </a>

                    <Link
                      to={`/resume-analysis/${resume._id}`}
                      className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                    >
                      <span>📊</span>
                      Resume Analysis
                    </Link>

                    <Link
                      to={`/jobMatch/${resume._id}`}
                      className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700"
                    >
                      <span>🎯</span>
                      Job Match
                    </Link>

                    <Link
                      to={`/mock-interview/${resume._id}`}
                      className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
                    >
                      <span>🎤</span>
                      Mock Interview
                    </Link>

                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(resume._id)}
                    disabled={deletingId === resume._id}
                    className="mt-4 w-full rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deletingId === resume._id
                      ? "Deleting..."
                      : "Delete Resume"}
                  </button>
                </div>
              ))}

            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MyResumes;

