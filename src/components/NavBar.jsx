import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav>
      <h1>NavBar</h1>
      <ul>
        <Link to="/">
          <li>Home</li>
        </Link>
        <Link to="/profile">
          <li>Profile</li>
        </Link>
        <Link to="/search">
          <li>Search</li>
        </Link>
      </ul>
    </nav>
  );
}
