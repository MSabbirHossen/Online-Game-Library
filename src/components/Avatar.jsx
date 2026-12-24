import { useState } from "react";
import { isHttpsUrl } from "../lib/validation";

export default function Avatar({ name, email, photoURL, className = "size-10 text-base" }) {
  const [failedUrl, setFailedUrl] = useState("");
  const showPhoto = isHttpsUrl(photoURL) && photoURL !== failedUrl;

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-wall font-bold text-ink ${className}`}
    >
      {showPhoto ? (
        <img
          src={photoURL}
          alt=""
          referrerPolicy="no-referrer"
          className="size-full object-cover"
          onError={() => setFailedUrl(photoURL)}
        />
      ) : (
        <span aria-hidden="true">{(name || email || "?").charAt(0).toUpperCase()}</span>
      )}
    </span>
  );
}
