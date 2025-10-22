import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getJobs as fetchJobs, deleteJob } from "../utils/jobStorage";
import JobCard from "../components/JobCard";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterLocation, setFilterLocation] = useState("all");
  const { user } = useAuth();

  // Charger les offres depuis localStorage (sûr si rien n'existe)
  useEffect(() => {
    const loaded = Array.isArray(fetchJobs()) ? fetchJobs() : [];
    setJobs(loaded);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Supprimer cette offre ?")) {
      deleteJob(id);
      setJobs(Array.isArray(fetchJobs()) ? fetchJobs() : []);
    }
  };

  // Liste unique des localisations disponibles (basée sur l'état pour éviter double lecture)
  const locations = useMemo(() => {
    const locs = jobs.map((job) => job?.location).filter(Boolean);
    return ["all", ...Array.from(new Set(locs))];
  }, [jobs]);

  // Filtrage dynamique — protéger les champs texte avec des fallbacks ''
  const filteredJobs = useMemo(() => {
    const s = (search || "").toLowerCase().trim();

    return jobs.filter((job) => {
      const title = (job?.title || "").toLowerCase();
      const desc = (job?.description || "").toLowerCase();

      const matchSearch =
        s === "" ? true : title.includes(s) || desc.includes(s);

      const matchType = filterType === "all" ? true : job?.type === filterType;

      const matchLocation =
        filterLocation === "all" ? true : job?.location === filterLocation;

      return matchSearch && matchType && matchLocation;
    });
  }, [jobs, search, filterType, filterLocation]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Offres de stage & alternance</h2>
        {user && (
          <Link
            to="/jobs/new"
            className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + Nouvelle offre
          </Link>
        )}
      </div>

      {/* 🔍 Barre de recherche et filtres */}
      <div className="bg-white rounded p-4 shadow mb-6 flex flex-col md:flex-row gap-3 md:items-center">
        <input
          type="text"
          placeholder="Rechercher une offre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded p-2 flex-1"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border rounded p-2"
        >
          <option value="all">Tous les types</option>
          <option value="stage">Stage</option>
          <option value="alternance">Alternance</option>
        </select>

        <select
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
          className="border rounded p-2"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc === "all" ? "Toutes les localisations" : loc}
            </option>
          ))}
        </select>
      </div>

      {/* 🧩 Liste des offres filtrées */}
      {filteredJobs.length === 0 ? (
        <p className="text-gray-600 text-center">
          Aucune offre ne correspond à votre recherche.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onDelete={user ? handleDelete : null}
            />
          ))}
        </div>
      )}
    </div>
  );
}
