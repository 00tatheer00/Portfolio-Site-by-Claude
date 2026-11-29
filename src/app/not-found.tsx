import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
      <div>
        <p className="mono mute">Error 404</p>
        <h1 className="h2" style={{ marginTop: 12 }}>This page <span className="blue">doesn&apos;t exist.</span></h1>
        <Link href="/" className="btn btn-blue" style={{ marginTop: 32 }}>Back to home →</Link>
      </div>
    </main>
  );
}
