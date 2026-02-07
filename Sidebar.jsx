import { Link } from "react-router-dom";
import { FaHome, FaUsers, FaCog } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>

      <Link to="/">
        <FaHome /> Dashboard
      </Link>

      <Link to="/users">
        <FaUsers /> Users
      </Link>

      <Link to="/settings">
        <FaCog /> Settings
      </Link>
    </div>
  );
}
