import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const linkBase =
  "flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-sm transition-colors";
const linkActive = "bg-ink text-paper";
const linkInactive = "text-paper/70 hover:text-paper hover:bg-white/5";

const userLinks = [
  { to: "/dashboard", label: "My Complaints" },
  { to: "/complaints/new", label: "File a Complaint" },
];

const agentLinks = [{ to: "/agent", label: "Assigned Cases" }];

const adminLinks = [
  { to: "/admin", label: "Dashboard" },
  { to: "/admin/complaints", label: "All Complaints" },
  { to: "/admin/agents", label: "Agents" },
  { to: "/admin/users", label: "Customers" },
];

const Sidebar = () => {
  const { user, logout } = useAuth();

  const links =
    user?.role === "admin" ? adminLinks : user?.role === "agent" ? agentLinks : userLinks;

  return (
    <aside className="w-64 shrink-0 bg-ink min-h-screen flex flex-col justify-between">
      <div>
        <div className="px-6 py-7 border-b border-white/10">
          <p className="font-mono text-[10px] tracking-[0.2em] text-paper/50 uppercase">
            Registry No. 001
          </p>
        <h1 className="font-display text-xl text-paper leading-tight mt-1">
  Online Complaint
  <br />
  Registration
</h1>
        </div>
        <nav className="px-3 py-5 flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/admin"}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="px-6 py-6 border-t border-white/10">
        <p className="text-paper text-sm font-medium">{user?.name}</p>
        <p className="text-paper/50 text-xs font-mono uppercase tracking-wide mt-0.5">
          {user?.role}
        </p>
        <button
          onClick={logout}
          className="mt-4 text-xs text-paper/60 hover:text-paper underline underline-offset-2"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
