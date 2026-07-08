import { useEffect, useState } from "react";
import api from "../api/axios";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import EmptyState from "../components/ui/EmptyState";

const emptyForm = { name: "", email: "", password: "", department: "", phone: "" };

const AdminAgents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/agents");
      setAgents(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/admin/agents", form);
      setForm(emptyForm);
      setShowForm(false);
      fetchAgents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleStatus = async (agent) => {
    await api.put(`/admin/users/${agent._id}/status`, { isActive: !agent.isActive });
    fetchAgents();
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
            Personnel Roster
          </p>
          <h2 className="font-display text-2xl mt-1">Agents</h2>
        </div>
        <Button onClick={() => setShowForm((s) => !s)}>
          {showForm ? "Cancel" : "Add Agent"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="folder-card mt-6 p-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Full name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              label="Password"
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <Input
              label="Department"
              placeholder="e.g. Billing Support"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
          </div>
          {error && <p className="text-xs text-stamp-red">{error}</p>}
          <div className="flex justify-end">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Creating…" : "Create Agent"}
            </Button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-ink-soft mt-8 font-mono">Loading roster…</p>
      ) : agents.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No agents yet" description="Add your first agent to start assigning cases." />
        </div>
      ) : (
        <div className="folder-card mt-6 divide-y divide-paper-line">
          {agents.map((a) => (
            <div key={a._id} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="font-medium">{a.name}</p>
                <p className="text-xs text-ink-soft">
                  {a.email} {a.department && `· ${a.department}`}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-mono uppercase tracking-wide ${
                    a.isActive ? "text-stamp-green" : "text-stamp-red"
                  }`}
                >
                  {a.isActive ? "Active" : "Deactivated"}
                </span>
                <Button variant="secondary" onClick={() => toggleStatus(a)}>
                  {a.isActive ? "Deactivate" : "Activate"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminAgents;
