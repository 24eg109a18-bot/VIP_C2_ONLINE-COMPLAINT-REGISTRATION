import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-ink flex flex-col items-center justify-center text-center px-6">
      <p className="font-mono text-[10px] tracking-[0.2em] text-paper/50 uppercase">
        Registry Error
      </p>
      <h1 className="font-display text-3xl text-paper mt-2">Page Not Filed</h1>
      <p className="text-paper/60 text-sm mt-2 max-w-xs">
        This record doesn't exist in the registry.
      </p>
      <Link to="/" className="text-paper underline underline-offset-2 text-sm mt-6">
        Return home
      </Link>
    </div>
  );
};

export default NotFound;
