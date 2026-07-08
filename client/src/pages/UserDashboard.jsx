import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ComplaintCard from "../components/complaints/ComplaintCard";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import { Select } from "../components/ui/Field";

const UserDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const query = status ? `?status=${status}` : "";
      const res = await api.get(`/complaints${query}`);
      setComplaints(res.data.data);
    } catch (err) {
      setError(err.message);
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
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
            Case File Index
          </p>
          <h2 className="font-display text-2xl mt-1">My Complaints</h2>
        </div>
        <Link to="/complaints/new">
          <Button>File a Complaint</Button>
        </Link>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <Select
          id="status-filter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-48"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="assigned">Assigned</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </Select>
      </div>

      {error && <p className="text-sm text-stamp-red mt-4">{error}</p>}

      {loading ? (
        <p className="text-sm text-ink-soft mt-8 font-mono">Retrieving case files…</p>
      ) : complaints.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No case files yet"
            description="When you file a complaint, it will appear here with a tracking number and live status."
            action={
              <Link to="/complaints/new">
                <Button className="mt-2">File your first complaint</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div>
          {complaints.map((c) => (
            <ComplaintCard key={c._id} complaint={c} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
