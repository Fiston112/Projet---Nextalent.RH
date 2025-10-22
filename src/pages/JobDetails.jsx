import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getJobById, deleteJob } from "../utils/jobStorage";
import { useAuth } from "../context/AuthContext"; // ✅ correction ici

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const found = getJobById(id);
    if (!found) {
      navigate("/jobs");
      return;
    }
    setJob(found);
  }, [id, navigate]);

  const handleDelete = () => {
    if (confirm("Voulez-vous supprimer cette offre ?")) {
      deleteJob(job.id);
      navigate("/jobs");
    }
  };

  if (!job)
    return <p className="text-center mt-6 text-gray-600">Chargement...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-6 mt-6">
      <h1 className="text-2xl font-bold mb-2">{job.title}</h1>
      <p className="text-gray-600 text-sm">
        {job.type} • {job.location}
      </p>

      <p className="mt-4 text-gray-800 leading-relaxed">{job.description}</p>

      <div className="mt-8 flex justify-between">
        <Link
          to="/jobs"
          className="text-blue-600 underline hover:text-blue-800 text-sm"
        >
          ← Retour aux offres
        </Link>

        <div className="flex gap-3">
          {user && (
            <button
              onClick={handleDelete}
              className="text-red-600 underline text-sm hover:text-red-800"
            >
              Supprimer
            </button>
          )}
          {!user && (
            <Link
              to={`/jobs/${job.id}/apply`} // ✅ correction ici
              className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
            >
              Postuler
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
