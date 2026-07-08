import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import StatusStamp from "../components/complaints/StatusStamp";
import PriorityTag from "../components/complaints/PriorityTag";
import ChatWindow from "../components/chat/ChatWindow";
import Button from "../components/ui/Button";
import { Select, TextArea } from "../components/ui/Field";
import { formatTicketId, formatDateTime } from "../utils/format";

const STATUS_OPTIONS = ["pending", "assigned", "in-progress", "resolved", "rejected"];

const ComplaintDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusForm, setStatusForm] = useState({ status: "", note: "" });
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState("");

  const fetchComplaint = async () => {
    try {
      const res = await api.get(`/complaints/${id}`);
      setComplaint(res.data.data);
      setStatusForm({ status: res.data.data.status, note: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaint();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (user?.role === "admin") {
      api
        .get("/admin/agents")
        .then((res) => setAgents(res.data.data))
        .catch(() => {});
    }
  }, [user]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setActionMsg("");
    try {
      const res = await api.put(`/complaints/${id}/status`, statusForm);
      setComplaint(res.data.data);
      setActionMsg("Status updated.");
    } catch (err) {
      setActionMsg(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!selectedAgent) return;
    setActionLoading(true);
    setActionMsg("");
    try {
      const res = await api.put(`/complaints/${id}/assign`, { agentId: selectedAgent });
      setComplaint(res.data.data);
      setActionMsg("Complaint assigned.");
    } catch (err) {
      setActionMsg(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-soft font-mono">Opening case file…</p>;
  if (error) return <p className="text-sm text-stamp-red">{error}</p>;
  if (!complaint) return null;

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="text-xs text-ink-soft hover:text-ink mb-4 font-mono"
      >
        ← Back
      </button>

      <div className="folder-card relative px-7 pt-8 pb-6">
        <span className="folder-tab">{formatTicketId(complaint._id, complaint.createdAt)}</span>

        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 className="font-display text-2xl">{complaint.title}</h2>
            <p className="text-sm text-ink-soft mt-2 max-w-xl whitespace-pre-wrap">
              {complaint.description}
            </p>
          </div>
          <StatusStamp status={complaint.status} />
        </div>

        <div className="flex flex-wrap items-center gap-5 mt-5 pt-4 border-t border-paper-line text-sm">
          <PriorityTag priority={complaint.priority} />
          <span className="text-ink-soft">
            Category: <span className="text-ink capitalize">{complaint.category}</span>
          </span>
          <span className="text-ink-soft">
            Filed by: <span className="text-ink">{complaint.createdBy?.name}</span>
          </span>
          {complaint.assignedTo && (
            <span className="text-ink-soft">
              Agent: <span className="text-ink">{complaint.assignedTo.name}</span>
            </span>
          )}
        </div>
      </div>

      {/* Admin: assign to agent */}
      {user?.role === "admin" && (
        <form
          onSubmit={handleAssign}
          className="folder-card mt-5 p-5 flex items-end gap-3 flex-wrap"
        >
          <Select
            label="Assign to agent"
            id="agent"
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="w-64"
          >
            <option value="">Select an agent…</option>
            {agents.map((a) => (
              <option key={a._id} value={a._id}>
                {a.name} {a.department ? `— ${a.department}` : ""}
              </option>
            ))}
          </Select>
          <Button type="submit" disabled={actionLoading || !selectedAgent}>
            Assign
          </Button>
        </form>
      )}

      {/* Agent/Admin: update status */}
      {(user?.role === "agent" || user?.role === "admin") && (
        <form onSubmit={handleStatusUpdate} className="folder-card mt-5 p-5 flex flex-col gap-4">
          <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
            Update Status
          </p>
          <div className="flex gap-3 flex-wrap items-end">
            <Select
              id="status"
              value={statusForm.status}
              onChange={(e) => setStatusForm({ ...statusForm, status: e.target.value })}
              className="w-48"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
            <Button type="submit" disabled={actionLoading}>
              Update
            </Button>
          </div>
          <TextArea
            id="note"
            label="Note (optional)"
            rows={2}
            placeholder="Add context for this status change"
            value={statusForm.note}
            onChange={(e) => setStatusForm({ ...statusForm, note: e.target.value })}
          />
        </form>
      )}

      {actionMsg && <p className="text-xs text-ink-soft mt-3">{actionMsg}</p>}

      {/* Status history timeline */}
      {complaint.statusHistory?.length > 0 && (
        <div className="folder-card mt-5 p-5">
          <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase mb-4">
            Case Timeline
          </p>
          <ul className="flex flex-col gap-3">
            {complaint.statusHistory
              .slice()
              .reverse()
              .map((h, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                  <div>
                    <span className="font-medium capitalize">{h.status}</span>
                    <span className="text-ink-soft"> · {formatDateTime(h.changedAt)}</span>
                    {h.note && <p className="text-ink-soft mt-0.5">{h.note}</p>}
                  </div>
                </li>
              ))}
          </ul>
        </div>
      )}

      <div className="mt-5">
        <ChatWindow complaintId={id} />
      </div>
    </div>
  );
};

export default ComplaintDetail;
