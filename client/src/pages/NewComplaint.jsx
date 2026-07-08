import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Input from "../components/ui/Input";
import { TextArea, Select } from "../components/ui/Field";
import Button from "../components/ui/Button";

const NewComplaint = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "other",
    priority: "medium",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/complaints", form);
      navigate(`/complaints/${res.data.data._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <p className="font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
        New Entry
      </p>
      <h2 className="font-display text-2xl mt-1">File a Complaint</h2>
      <p className="text-sm text-ink-soft mt-2">
        Describe the issue clearly — a registry number will be assigned once submitted.
      </p>

      <form onSubmit={handleSubmit} className="folder-card mt-8 p-7 flex flex-col gap-5">
        <Input
          label="Title"
          id="title"
          required
          placeholder="Short summary of the issue"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <TextArea
          label="Description"
          id="description"
          required
          rows={6}
          placeholder="Explain what happened, when, and any relevant details"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Category"
            id="category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="billing">Billing</option>
            <option value="technical">Technical</option>
            <option value="service">Service</option>
            <option value="product">Product</option>
            <option value="staff-behavior">Staff Behavior</option>
            <option value="other">Other</option>
          </Select>
          <Select
            label="Priority"
            id="priority"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </Select>
        </div>

        {error && (
          <p className="text-xs text-stamp-red bg-stamp-red/5 border border-stamp-red/30 rounded-sm px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Submitting…" : "Submit Complaint"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default NewComplaint;
