import { useNavigate } from "react-router-dom";

import './LandingPage.css'

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="ambientbg-landingpage">
     

      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h1>Patrick Conference Planner</h1>
        <p className="landingpage"> Welcome to the Event Planner</p>

        <button onClick={() => navigate("/venue")}>
          Start Planning
        </button>
      </div>
    </div>
  );
}