import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const roleHome = { user: "/dashboard", agent: "/agent", admin: "/admin" };

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      navigate(roleHome[data.role] || "/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="font-mono text-[10px] tracking-[0.2em] text-paper/50 uppercase">
            Registry No. 001
          </p>
          <h1 className="font-display text-2xl text-paper mt-1">Online Complaint Registration</h1>
          <p className="text-paper/60 text-sm mt-2">Sign in to open your case file</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-paper-card rounded-sm p-7 flex flex-col gap-4 shadow-folder">
          <Input
            label="Email"
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            id="password"
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />
          {error && (
            <p className="text-xs text-stamp-red bg-stamp-red/5 border border-stamp-red/30 rounded-sm px-3 py-2">
              {error}
            </p>
          )}
          <Button type="submit" disabled={loading} className="w-full mt-2">
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <p className="text-center text-sm text-paper/60 mt-6">
          New here?{" "}
          <Link to="/register" className="text-paper underline underline-offset-2">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
