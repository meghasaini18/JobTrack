import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Return to Dashboard</Link>
    </section>
  );
}

export default NotFound;