import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-surface/80 border-b border-border">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-xl font-semibold tracking-tight text-primary"
        >
          Food Palace
        </Link>

        <span className="text-sm text-muted">Discover beautiful recipes</span>
      </div>
    </header>
  );
}
