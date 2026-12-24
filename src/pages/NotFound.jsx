import { Link } from "react-router";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Page not found | GameHub",
    description: "There is no page at this address.",
    noindex: true,
  });
  return (
    <div className="wrap py-16">
      <h1 className="display text-4xl sm:text-5xl">Nothing on this shelf</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">
        There's no page at this address. A game may have been removed because it closed down.
      </p>
      <Link to="/explore" className="btn btn-primary mt-7">
        Browse all games
      </Link>
    </div>
  );
}
