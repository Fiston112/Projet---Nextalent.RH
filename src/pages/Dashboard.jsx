import { useAuth } from "../context/AuthContext";
import {
  getApplications,
  updateApplicationStatus,
  getApplicationsByJob,
} from "../utils/applicationStorage";
import { useState, useEffect } from "react";
import { getJobs } from "../utils/jobStorage";

export default function Dashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterJob, setFilterJob] = useState("all");

  useEffect(() => {
    setApplications(getApplications());
    setJobs(getJobs());
  }, []);

  const handleStatusChange = (id, newStatus) => {
    updateApplicationStatus(id, newStatus);
    setApplications(getApplications());
  };

  const filteredApps = applications.filter((a) => {
    const matchSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.jobTitle.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      filterStatus === "all" ? true : a.status === filterStatus;
    const matchJob = filterJob === "all" ? true : a.jobId === filterJob;
    return matchSearch && matchStatus && matchJob;
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tableau de bord recruteur</h1>
      <p className="text-gray-700 mb-6">
        Bonjour, <span className="font-semibold">{user?.name}</span> 👋
      </p>

      {/* 🔍 Filtres et recherche */}
      <div className="bg-white p-4 rounded shadow flex flex-col md:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Rechercher une candidature..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded flex-1"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">Tous les statuts</option>
          <option value="en attente">En attente</option>
          <option value="entretien">Entretien</option>
          <option value="accepté">Accepté</option>
          <option value="refusé">Refusé</option>
        </select>

        <select
          value={filterJob}
          onChange={(e) => setFilterJob(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">Toutes les offres</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title}
            </option>
          ))}
        </select>
      </div>

      {/* 📋 Liste des candidatures */}
      {filteredApps.length === 0 ? (
        <p className="text-gray-500">
          Aucune candidature ne correspond à vos filtres.
        </p>
      ) : (
        <div className="grid gap-3">
          {filteredApps.map((a) => (
            <div
              key={a.id}
              className="bg-white p-4 rounded shadow flex flex-col md:flex-row justify-between items-start md:items-center"
            >
              <div>
                <p className="font-semibold">{a.name}</p>
                <p className="text-sm text-gray-600">{a.email}</p>
                <p className="text-sm mt-1">
                  <span className="font-medium">Offre :</span> {a.jobTitle}
                </p>
                <p className="text-sm mt-1">
                  <span className="font-medium">Date :</span> {a.date}
                </p>
              </div>

              <div className="mt-3 md:mt-0 flex flex-col md:flex-row gap-3 items-start md:items-center">
                <span className="text-sm text-gray-700">{a.message}</span>
                <select
                  value={a.status}
                  onChange={(e) => handleStatusChange(a.id, e.target.value)}
                  className={`border p-1 rounded text-sm ${
                    a.status === "accepté"
                      ? "bg-green-100 text-green-800"
                      : a.status === "refusé"
                      ? "bg-red-100 text-red-800"
                      : a.status === "entretien"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <option value="en attente">En attente</option>
                  <option value="entretien">Entretien</option>
                  <option value="accepté">Accepté</option>
                  <option value="refusé">Refusé</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
