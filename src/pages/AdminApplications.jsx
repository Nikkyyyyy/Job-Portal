import { useEffect, useMemo, useState } from "react";
import {
  getApplications,
  updateApplicationStatus,
} from "../services/applicationService";
import "./AdminApplications.css";

function AdminApplications() {
  const [adminKey, setAdminKey] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;
  const statuses = ["Submitted", "Reviewed", "Shortlisted", "Rejected"];

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  async function loadApplications(key = adminKey) {
    try {
      setLoading(true);
      setError("");

      const data = await getApplications(key);
      setApplications(data.applications);
      setAuthenticated(true);
    } catch (err) {
      setError(err.message || "Unable to load applications.");
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    await loadApplications(adminKey);
  }

  async function handleStatusChange(id, status) {
    try {
      setError("");

      const data = await updateApplicationStatus(id, status, adminKey);

      setApplications((previous) =>
        previous.map((application) =>
          application._id === id ? data.application : application
        )
      );
    } catch (err) {
      setError(err.message || "Unable to update application status.");
    }
  }

  function exportApplicationsCSV() {
    const headers = [
      "Applicant Name",
      "Email",
      "Phone",
      "Job Title",
      "Company",
      "Status",
      "Applied Date",
    ];

    const escapeCSV = (value) => {
      let safeValue = String(value ?? "");

      // Prevent spreadsheet formula injection
      if (/^[=+\-@\t\r]/.test(safeValue)) {
        safeValue = "'" + safeValue;
      }

      return `"${safeValue.replace(/"/g, '""')}"`;
    };

    const rows = filteredApplications.map((app) => [
      app.name,
      app.email,
      app.phone,
      app.jobTitle,
      app.company,
      app.status,
      new Date(app.createdAt).toLocaleDateString(),
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "job-applications.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        application.name,
        application.email,
        application.jobTitle,
        application.company,
      ].some((value) => value?.toLowerCase().includes(searchText));

      const matchesStatus =
        statusFilter === "All" || application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / itemsPerPage)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedApplications = filteredApplications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (!authenticated) {
    return (
      <div className="admin-login-page">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <h1>Admin Dashboard</h1>
          <p>Enter your admin key to view applications.</p>

          <input
            type="password"
            placeholder="Enter admin key"
            value={adminKey}
            onChange={(event) => setAdminKey(event.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Checking..." : "Access Dashboard"}
          </button>

          {error && <p className="admin-error">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <main className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Applications Dashboard</h1>
          <p>Manage and review submitted job applications.</p>
        </div>

        <div className="admin-header-actions">
          <button
            className="admin-refresh"
            onClick={() => loadApplications()}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "↻ Refresh"}
          </button>

          <button
            className="admin-export"
            onClick={exportApplicationsCSV}
            disabled={filteredApplications.length === 0}
          >
            Export CSV
          </button>

          <button
            className="admin-logout"
            onClick={() => {
              setAuthenticated(false);
              setAdminKey("");
              setApplications([]);
              setSearch("");
              setStatusFilter("All");
              setCurrentPage(1);
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div>
          <span>Total Applications</span>
          <strong>{applications.length}</strong>
        </div>

        <div>
          <span>Submitted</span>
          <strong>
            {applications.filter((app) => app.status === "Submitted").length}
          </strong>
        </div>

        <div>
          <span>Reviewed</span>
          <strong>
            {applications.filter((app) => app.status === "Reviewed").length}
          </strong>
        </div>

        <div>
          <span>Shortlisted</span>
          <strong>
            {applications.filter((app) => app.status === "Shortlisted").length}
          </strong>
        </div>

        <div>
          <span>Rejected</span>
          <strong>
            {applications.filter((app) => app.status === "Rejected").length}
          </strong>
        </div>
      </div>

      <div className="admin-filters">
        <input
          type="search"
          placeholder="Search applicant, email, job or company..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="admin-error">{error}</p>}

      {loading ? (
        <p>Loading applications...</p>
      ) : filteredApplications.length === 0 ? (
        <p className="admin-empty">No applications found.</p>
      ) : (
        <>
          <div className="applications-list">
            {paginatedApplications.map((application) => (
              <article className="application-card" key={application._id}>
                <div className="application-card-header">
                  <div>
                    <h2>{application.name}</h2>
                    <p>
                      {application.jobTitle} at {application.company}
                    </p>
                  </div>

                  <select
                    value={application.status}
                    onChange={(event) =>
                      handleStatusChange(application._id, event.target.value)
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="applicant-details">
                  <p>
                    <strong>Email:</strong> {application.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {application.phone}
                  </p>
                  <p>
                    <strong>Applied:</strong>{" "}
                    {new Date(application.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="cover-letter">
                  <strong>Cover Letter</strong>
                  <p>{application.coverLetter}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="admin-pagination">
            <button
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default AdminApplications;
