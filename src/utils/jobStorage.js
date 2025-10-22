// src/utils/jobStorage.js
const STORAGE_KEY = "nextalent_rh";

// 🔹 Récupère toutes les offres
export function getJobs() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

// 🔹 Sauvegarde toutes les offres
export function saveJobs(jobs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

// 🔹 Ajoute une nouvelle offre
export function addJob(job) {
  const jobs = getJobs();
  const newJob = { ...job, id: Date.now().toString() };
  jobs.push(newJob);
  saveJobs(jobs);
}

// 🔹 Supprime une offre par ID
export function deleteJob(id) {
  const jobs = getJobs().filter((j) => j.id !== id);
  saveJobs(jobs);
}

// 🔹 Récupère une offre spécifique
export function getJobById(id) {
  return getJobs().find((j) => j.id === id);
}
