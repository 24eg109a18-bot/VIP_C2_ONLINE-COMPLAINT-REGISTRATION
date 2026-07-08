import { useEffect, useState } from "react";
import api from "../api/axios";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import { formatDate } from "../utils/format";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleStatus = async (u) => {
    await api.put(`/admin/users/${u._id}/status`, { isActive: !u.isActive });
    fetchUsers();
  };

  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
        Public Registrants
      </p>
      <h2 className="font-display text-2xl mt-1">Customers</h2>

      {loading ? (
        <p className="text-sm text-ink-soft mt-8 font-mono">Loading registrants…</p>
      ) : users.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No customers registered yet" />
        </div>
      ) : (
        <div className="folder-card mt-6 divide-y divide-paper-line">
          {users.map((u) => (
            <div key={u._id} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="font-medium">{u.name}</p>
                <p className="text-xs text-ink-soft">
                  {u.email} · Joined {formatDate(u.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-mono uppercase tracking-wide ${
                    u.isActive ? "text-stamp-green" : "text-stamp-red"
                  }`}
                >
                  {u.isActive ? "Active" : "Deactivated"}
                </span>
                <Button variant="secondary" onClick={() => toggleStatus(u)}>
                  {u.isActive ? "Deactivate" : "Activate"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
