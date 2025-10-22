import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { getJobById } from "../utils/jobStorage";
import { addApplication } from "../utils/applicationStorage";

export default function JobApply() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = getJobById(id);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    cv: "",
  });

  // Si aucune offre ne correspond à l'ID
  if (!job) {
    return <p className="text-center mt-6 text-gray-600">Offre introuvable.</p>;
  }

  // Gère les changements de champ
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Gère la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();

    addApplication({
      ...form,
      jobId: job.id, // ✅ correction : job.Id → job.id
      jobTitle: job.title,
      date: new Date().toLocaleDateString(),
    });

    alert("Candidature envoyée !");
    navigate("/jobs");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow mt-6">
      <h2 className="text-xl font-semibold mb-2">
        Postuler pour : {job.title}
      </h2>
      <p className="text-gray-600 mb-4">
        {job.location} • {job.type}
      </p>

      <form onSubmit={handleSubmit} className="grid gap-3">
        <input
          name="name"
          placeholder="Nom complet"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <textarea
          name="message"
          placeholder="Motivation / Message"
          value={form.message}
          onChange={handleChange}
          className="border p-2 rounded h-28"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Envoyer la candidature
        </button>
      </form>

      <Link
        to={`/jobs/${job.id}`}
        className="block mt-4 text-sm text-blue-600 underline"
      >
        ← Retour à l’offre
      </Link>
    </div>
  );
}
