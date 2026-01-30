import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <h2 className="logo">FoodKart</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <Link to="/ai">AI</Link>
        <Link to="/group">Group</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/tracking">Tracking</Link>
        <Link to="/admin">Admin</Link>

        {user ? (
          <button onClick={logout} className="logout-btn">Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
