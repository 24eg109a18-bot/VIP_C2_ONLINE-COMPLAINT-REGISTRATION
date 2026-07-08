import { useEffect, useState } from "react";
import api from "../api/axios";
import ComplaintCard from "../components/complaints/ComplaintCard";
import EmptyState from "../components/ui/EmptyState";
import { Select } from "../components/ui/Field";

const AgentDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const query = status ? `?status=${status}` : "";
      const res = await api.get(`/complaints${query}`);
      setComplaints(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
        Casework Queue
      </p>
      <h2 className="font-display text-2xl mt-1">Assigned Cases</h2>

      <div className="mt-6">
        <Select
          id="status-filter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-48"
        >
          <option value="">All statuses</option>
          <option value="assigned">Assigned</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </Select>
      </div>

      {loading ? (
        <p className="text-sm text-ink-soft mt-8 font-mono">Retrieving case files…</p>
      ) : complaints.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No cases assigned"
            description="Complaints assigned to you by an administrator will appear here."
          />
        </div>
      ) : (
        <div>
          {complaints.map((c) => (
            <ComplaintCard key={c._id} complaint={c} linkPrefix="/agent/complaints" />
          ))}
        </div>
      )}
    </div>
  );
};

export default AgentDashboard;
