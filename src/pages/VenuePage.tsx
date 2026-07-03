import { Link } from "react-router-dom";
import RoomList from "../components/rooms/RoomList";
import Navbar from "../components/Navbar";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

export default function VenuePage() {
  const { venueTotal, orderLines } = useOrder();

  return (
    <div className="page-shell">
      <div className="page-card">
        <Navbar />
        <div className="page-header">
          <div className="page-header-text">
            <h1>Venue Selection</h1>
          </div>
          
        </div>

        <RoomList />

        <div className="summary-card">
          <h3>Venue Summary</h3>
          <ul className="summary-list">
            {orderLines
              .filter((item) => item.category === "venue")
              .map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span>₱{item.total.toLocaleString()}</span>
                </li>
              ))}
          </ul>
          
        </div>

              <div className="summary-card2">
                <div className="summary-total">Venue Total: ₱{venueTotal.toLocaleString()}</div>
              </div>

      </div>
    </div>
  );
}