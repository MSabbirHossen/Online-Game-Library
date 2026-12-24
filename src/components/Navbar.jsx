import { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, NavLink, useLocation } from "react-router";
import { useAuth } from "../context/auth";
import { useShelf } from "../hooks/useShelf";
import Avatar from "./Avatar";
import Logo from "./Logo";

const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center font-semibold underline-offset-8 hover:underline ${
    isActive ? "underline decoration-3" : ""
  }`;

export default function Navbar() {
  const { user, loading } = useAuth();
  const { ids } = useShelf();
  const { pathname } = useLocation();
  const [openOn, setOpenOn] = useState(null);
  const toggleRef = useRef(null);
  // Tied to the page it was opened on, so it closes itself after navigating.
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const links = (
    <>
      <NavLink to="/explore" className={linkClass}>
        All games
      </NavLink>
      <NavLink to="/shelf" className={linkClass}>
        My shelf{ids.length > 0 && ` (${ids.length})`}
      </NavLink>
      <NavLink to="/developers" className={linkClass}>
        About
      </NavLink>
    </>
  );

  const account = user ? (
    <Link to="/my-profile" className="flex min-h-11 items-center gap-2 font-semibold">
      <Avatar {...user} />
      <span className="md:sr-only">My profile</span>
    </Link>
  ) : (
    <>
      <NavLink to="/login" className={linkClass}>
        Log in
      </NavLink>
      <Link to="/register" className="btn btn-ink">
        Create account
      </Link>
    </>
  );

  return (
    <header className="on-wall sticky top-0 z-40 bg-wall text-ink">
      <nav aria-label="Main" className="wrap">
        <div className="flex min-h-16 items-center justify-between gap-6">
          <Link to="/" className="flex min-h-11 items-center gap-2" aria-label="GameHub home">
            <Logo className="size-8" />
            <span className="display text-xl">GameHub</span>
          </Link>
          <div className="hidden flex-1 items-center gap-7 md:flex">{links}</div>
          <div className="hidden min-h-11 items-center gap-5 md:flex">{!loading && account}</div>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 grid size-11 place-items-center text-xl md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="flex flex-col gap-2 border-t-2 border-ink py-4 md:hidden">
            {links}
            {!loading && account}
          </div>
        )}
      </nav>
    </header>
  );
}
