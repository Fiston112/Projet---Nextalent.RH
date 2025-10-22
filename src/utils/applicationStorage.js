const STORAGE_KEY = "altstage_applications";

export function getApplications() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveApplications(applications) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

export function addApplication(application) {
  const apps = getApplications();
  apps.push({
    id: Date.now().toString(),
    status: "en attente", // 🆕 statut par défaut
    ...application,
  });
  saveApplications(apps);
}

export function updateApplicationStatus(id, newStatus) {
  const apps = getApplications();
  const updated = apps.map((a) =>
    a.id === id ? { ...a, status: newStatus } : a
  );
  saveApplications(updated);
}

export function getApplicationsByJob(jobId) {
  return getApplications().filter((a) => a.jobId === jobId);
}
