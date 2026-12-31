
const API_URL = `${
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
}/jobs`;

// Fetch all jobs from the backend
export const getJobs = async () => {
  const response = await fetch(API_URL);
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch jobs");
  }

  return data.jobs;
};

// Fetch one job using its MongoDB ID
export const getJobById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch job");
  }

  return data.job;
};
