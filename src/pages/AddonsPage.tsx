import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import AddonList from "../components/addons/AddonList";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

export default function AddonsPage() {
  const { addonTotal, orderLines } = useOrder();

  return (
    <div className="page-shell">
      <div className="page-card">
        <Navbar />
        <div className="page-header">
          <div className="page-header-text">
            <h1>Addons Selection</h1>
            
          </div>
       
        </div>

        <AddonList />

        <div className="summary-card">
          <h3>Addon Summary</h3>
          <ul className="summary-list">
            {orderLines
              .filter((item) => item.category === "addon")
              .map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span>₱{item.total.toLocaleString()}</span>
                </li>
              ))}
          </ul>
          <div className="summary-total">Addon Total: ₱{addonTotal.toLocaleString()}</div>
        </div>

      <div className="summary-card2">
              <div className="summary-total">Addon Total: ₱{addonTotal.toLocaleString()}</div>
            </div>

      </div>
    </div>
  );
}