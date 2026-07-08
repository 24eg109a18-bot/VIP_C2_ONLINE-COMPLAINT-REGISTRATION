import { useEffect, useState } from "react";
import api from "../api/axios";
import ComplaintCard from "../components/complaints/ComplaintCard";
import EmptyState from "../components/ui/EmptyState";
import { Select } from "../components/ui/Field";

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({ status: "", category: "" });
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append("status", filters.status);
      if (filters.category) params.append("category", filters.category);
      const res = await api.get(`/admin/complaints?${params.toString()}`);
      setComplaints(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
        Full Registry
      </p>
      <h2 className="font-display text-2xl mt-1">All Complaints</h2>

      <div className="mt-6 flex gap-3">
        <Select
          id="status-filter"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="w-48"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="assigned">Assigned</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </Select>
        <Select
          id="category-filter"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="w-48"
        >
          <option value="">All categories</option>
          <option value="billing">Billing</option>
          <option value="technical">Technical</option>
          <option value="service">Service</option>
          <option value="product">Product</option>
          <option value="staff-behavior">Staff Behavior</option>
          <option value="other">Other</option>
        </Select>
      </div>

      {loading ? (
        <p className="text-sm text-ink-soft mt-8 font-mono">Retrieving case files…</p>
      ) : complaints.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No complaints match these filters" />
        </div>
      ) : (
        <div>
          {complaints.map((c) => (
            <ComplaintCard key={c._id} complaint={c} linkPrefix="/admin/complaints" />
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminComplaints;
