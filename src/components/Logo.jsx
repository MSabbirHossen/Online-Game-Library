export default function Logo({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#10242b" />
      <path d="M6 7h5v16H6z" fill="#c4361f" />
      <path d="M12 9h5v14h-5z" fill="#a5dccb" />
      <path d="M19.3 8.2l4.8-1.3 4.1 15.5-4.8 1.3z" fill="#ffc73a" />
      <path d="M4 24h24v2.5H4z" fill="#fff" />
    </svg>
  );
}
