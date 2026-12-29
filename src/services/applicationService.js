const API_URL = "http://localhost:5000/api/applications";

// Submit a job application
export const submitApplication = async (applicationData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(applicationData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to submit application.");
  }

  return data;
};

// Get all applications (admin only)
export const getApplications = async (adminKey) => {
  const response = await fetch(API_URL, {
    headers: {
      "x-admin-key": adminKey,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch applications.");
  }

  return data;
};

// Update application status (admin only)
export const updateApplicationStatus = async (id, status, adminKey) => {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey,
    },
    body: JSON.stringify({ status }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update application status.");
  }

  return data;
};
