import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav>
      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/curriculum">Curriculum</Link>
        <Link to="/attendance">Attendance</Link>
      </div>
      <div>
        <span>Role: {role}</span>
        <button onClick={handleLogout} style={{marginLeft:"10px"}}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;