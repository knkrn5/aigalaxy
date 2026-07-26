import { NavLink } from "react-router";

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary px-6">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-bold text-primary tracking-tighter mb-4">
          404
        </h1>
        <p className="text-2xl font-semibold text-primary mb-2">
          Page Not Found
        </p>
        <p className="text-secondary mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <NavLink
          to="/"
          className="inline-block px-6 py-3 rounded-xl border border-primary text-primary bg-secondary hover-bg-primary transition-colors duration-200 font-medium"
        >
          Back to Home
        </NavLink>
      </div>
    </div>
  );
}
