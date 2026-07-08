import { useEffect, useState } from "react";
import api from "../api/axios";
import StatCard from "../components/ui/StatCard";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
        Registry Overview
      </p>
      <h2 className="font-display text-2xl mt-1">Admin Dashboard</h2>

      {loading ? (
        <p className="text-sm text-ink-soft mt-8 font-mono">Tallying the ledger…</p>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <StatCard label="Registered Customers" value={stats.totalUsers} />
            <StatCard label="Active Agents" value={stats.totalAgents} />
            <StatCard label="Total Complaints" value={stats.totalComplaints} />
          </div>

          <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase mt-10 mb-4">
            Status Breakdown
          </p>
          <div className="grid grid-cols-5 gap-4">
            <StatCard
              label="Pending"
              value={stats.statusBreakdown.pending || 0}
              accent="text-stamp-amber"
            />
            <StatCard
              label="Assigned"
              value={stats.statusBreakdown.assigned || 0}
              accent="text-stamp-slate"
            />
            <StatCard
              label="In Progress"
              value={stats.statusBreakdown["in-progress"] || 0}
              accent="text-stamp-slate"
            />
            <StatCard
              label="Resolved"
              value={stats.statusBreakdown.resolved || 0}
              accent="text-stamp-green"
            />
            <StatCard
              label="Rejected"
              value={stats.statusBreakdown.rejected || 0}
              accent="text-stamp-red"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
