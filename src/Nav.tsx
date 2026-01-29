import "./Nav.css";
import { useNavigate } from "react-router-dom";

function Nav() {
  const navigate = useNavigate();
  return (
    <>
      <div className="nav">
        <button className="btn-nav" onClick={() => navigate("/")}>
          Home
        </button>
        <button className="btn-nav" onClick={() => navigate("/settings")}>
          Settings
        </button>
      </div>
    </>
  );
}

export default Nav;
