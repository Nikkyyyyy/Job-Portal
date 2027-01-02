import { useCallback, useEffect, useState } from "react";
import {
  getApplications,
  updateApplicationStatus,
} from "../services/applicationService";
import "./AdminApplications.css";

function AdminApplications() {
  const [adminKey, setAdminKey] = useState(
    () => sessionStorage.getItem("adminKey") || ""
  );
  const [authenticated, setAuthenticated] = useState(false);
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusCounts, setStatusCounts] = useState({
    Submitted: 0,
    Reviewed: 0,
    Shortlisted: 0,
    Rejected: 0,
  });

  const itemsPerPage = 5;
  const statuses = ["Submitted", "Reviewed", "Shortlisted", "Rejected"];

  const loadApplications = useCallback(
    async (key, page, searchValue, statusValue) => {
      try {
        setLoading(true);
        setError("");

        const data = await getApplications(key, {
          page,
          limit: itemsPerPage,
          search: searchValue,
          status: statusValue,
        });

        setApplications(data.applications || []);
        setCurrentPage(data.currentPage);
        setTotalPages(data.totalPages || 1);
        setStatusCounts(
          data.statusCounts || {
            Submitted: 0,
            Reviewed: 0,
            Shortlisted: 0,
            Rejected: 0,
          }
        );

        setAuthenticated(true);
      } catch (err) {
        setError(err.message || "Unable to load applications.");
        setAuthenticated(false);
        sessionStorage.removeItem("adminKey");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Restore the admin session after a page refresh
  useEffect(() => {
    const savedKey = sessionStorage.getItem("adminKey");

    if (savedKey) {
      loadApplications(savedKey, 1, "", "All");
    }
  }, [loadApplications]);

  // Login

  // Search and status filtering
  useEffect(() => {
    if (!authenticated) return;

    const timeout = setTimeout(() => {
      loadApplications(adminKey, 1, search, statusFilter);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, statusFilter, authenticated, adminKey, loadApplications]);

  // Change application status
  async function handleStatusChange(id, status) {
    try {
      setError("");

      await updateApplicationStatus(id, status, adminKey);

      await loadApplications(adminKey, currentPage, search, statusFilter);
    } catch (err) {
      setError(err.message || "Unable to update application status.");
    }
  }

  function handlePageChange(page) {
    loadApplications(adminKey, page, search, statusFilter);
  }

  // Export applications as CSV
  async function exportApplicationsCSV() {
    try {
      setExporting(true);
      setError("");

      const allApplications = [];

      const firstPage = await getApplications(adminKey, {
        page: 1,
        limit: 100,
        search,
        status: statusFilter,
      });

      allApplications.push(...firstPage.applications);

      for (let page = 2; page <= firstPage.totalPages; page++) {
        const data = await getApplications(adminKey, {
          page,
          limit: 100,
          search,
          status: statusFilter,
        });

        allApplications.push(...data.applications);
      }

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

        if (/^[=+\-@\t\r]/.test(safeValue)) {
          safeValue = "'" + safeValue;
        }

        return `"${safeValue.replace(/"/g, '""')}"`;
      };

      const rows = allApplications.map((app) => [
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
    } catch (err) {
      setError(err.message || "Unable to export applications.");
    } finally {
      setExporting(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("adminKey");

    setAdminKey("");
    setAuthenticated(false);
    setApplications([]);
    setSearch("");
    setStatusFilter("All");
    setCurrentPage(1);
    setTotalPages(1);
    setStatusCounts({
      Submitted: 0,
      Reviewed: 0,
      Shortlisted: 0,
      Rejected: 0,
    });
    setError("");
  }

  const totalApplications = Object.values(statusCounts).reduce(
    (total, count) => total + count,
    0
  );

  if (!authenticated) {
    return (
      <div className="admin-login-page">
        <form
          className="admin-login-card"
          onSubmit={async (event) => {
            event.preventDefault();

            try {
              setLoading(true);
              setError("");

              const data = await getApplications(adminKey, {
                page: 1,
                limit: itemsPerPage,
                search,
                status: statusFilter,
              });

              sessionStorage.setItem("adminKey", adminKey);

              setApplications(data.applications || []);
              setCurrentPage(data.currentPage);
              setTotalPages(data.totalPages || 1);
              setStatusCounts(
                data.statusCounts || {
                  Submitted: 0,
                  Reviewed: 0,
                  Shortlisted: 0,
                  Rejected: 0,
                }
              );

              setAuthenticated(true);
            } catch (err) {
              setError(err.message || "Unable to load applications.");
            } finally {
              setLoading(false);
            }
          }}
        >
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
            onClick={() =>
              loadApplications(adminKey, currentPage, search, statusFilter)
            }
            disabled={loading}
          >
            {loading ? "Refreshing..." : "↻ Refresh"}
          </button>

          <button
            className="admin-export"
            onClick={exportApplicationsCSV}
            disabled={exporting || totalApplications === 0}
          >
            {exporting ? "Exporting..." : "Export CSV"}
          </button>

          <button className="admin-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div>
          <span>Total Applications</span>
          <strong>{totalApplications}</strong>
        </div>
        <div>
          <span>Submitted</span>
          <strong>{statusCounts.Submitted}</strong>
        </div>
        <div>
          <span>Reviewed</span>
          <strong>{statusCounts.Reviewed}</strong>
        </div>
        <div>
          <span>Shortlisted</span>
          <strong>{statusCounts.Shortlisted}</strong>
        </div>
        <div>
          <span>Rejected</span>
          <strong>{statusCounts.Rejected}</strong>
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
      ) : applications.length === 0 ? (
        <p className="admin-empty">No applications found.</p>
      ) : (
        <>
          <div className="applications-list">
            {applications.map((application) => (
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
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || loading}
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || loading}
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
