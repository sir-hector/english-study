import { Link } from "react-router";

export function NotFound() {
  return (
    <>
      <p className="kicker">404</p>
      <h1>Nothing here</h1>
      <p className="subtitle">That page doesn't exist.</p>
      <Link className="btn" to="/">Back home</Link>
    </>
  );
}
