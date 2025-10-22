import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function JobCard({ job, onDelete }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="card flex flex-col justify-between min-h-[200px]"
    >
      {/* Haut de la carte */}
      <div>
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-lg text-gray-800">{job.title}</h3>
          <span
            className={`badge ${
              job.type === "stage"
                ? "bg-blue-100 text-blue-800"
                : "bg-purple-100 text-purple-800"
            }`}
          >
            {job.type}
          </span>
        </div>

        <p className="text-sm text-gray-600 mt-1">{job.location}</p>

        <p className="mt-3 text-gray-700 text-sm line-clamp-3">
          {job.description}
        </p>
      </div>

      {/* Bas de la carte */}
      <div className="flex justify-between items-center mt-5 text-sm">
        <Link to={`/jobs/${job.id}`} className="btn btn-outline text-sm">
          Voir l’offre
        </Link>

        {onDelete && (
          <button
            onClick={() => onDelete(job.id)}
            className="text-red-600 hover:text-red-800 underline"
          >
            Supprimer
          </button>
        )}
      </div>
    </motion.div>
  );
}
