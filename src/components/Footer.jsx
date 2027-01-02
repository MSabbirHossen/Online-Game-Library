import { Link } from "react-router";
import { checkedOn } from "../lib/games";
import { socialLinks } from "../data/contact";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink py-12 text-white">
      <div className="wrap grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-md text-sm">
          <p className="display text-xl">GameHub</p>
          <p className="mt-3 text-white/80">
            An independent guide, not connected to the publishers listed. Game names and
            artwork belong to their owners. Ratings, sizes and requirements come from the US App Store, checked on{" "}
            {checkedOn}.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {[
              ["/explore", "All games"],
              ["/shelf", "My shelf"],
              ["/developers", "About and contact"],
              ["/privacy", "Privacy"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="inline-flex min-h-11 items-center hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          {socialLinks.map(({ name, url }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:underline"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap mt-8 text-sm text-white/80">
        © {new Date().getFullYear()} GameHub, made by Md. Sabbir Hossen
      </p>
    </footer>
  );
}
