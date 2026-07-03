
import RoomList from "../components/rooms/RoomList";
import Navbar from "../components/Navbar";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

export default function VenuePage() {
  const { venueTotal } = useOrder();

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

       

              <div className="summary-card2">
                <div className="summary-total">Venue Total: ₱{venueTotal.toLocaleString()}</div>
              </div>

      </div>
    </div>
  );
}