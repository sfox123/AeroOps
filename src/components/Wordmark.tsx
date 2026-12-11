import Link from "next/link";

/** Interim wordmark per brief 5.2, until the founder supplies [LOGO FILES]. */
export default function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="AeroOps Solutions, home">
      <span className="wordmark__main">AeroOps</span>
      <span className="wordmark__sub">SOLUTIONS</span>
    </Link>
  );
}
