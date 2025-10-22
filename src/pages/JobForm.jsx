import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addJob } from "../utils/jobStorage";

export default function JobForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    type: "stage",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob(form);
    navigate("/jobs");
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Nouvelle offre</h2>

      <form onSubmit={handleSubmit} className="grid gap-3">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Titre de l'offre"
          className="border p-2 rounded"
          required
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="stage">Stage</option>
          <option value="alternance">Alternance</option>
        </select>

        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Lieu du stage ou de l’alternance"
          className="border p-2 rounded"
          required
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description de l'offre"
          className="border p-2 rounded h-28"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Enregistrer
        </button>
      </form>
    </div>
  );
}
