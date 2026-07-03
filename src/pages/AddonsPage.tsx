
import Navbar from "../components/Navbar";
import AddonList from "../components/addons/AddonList";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

export default function AddonsPage() {
  const { addonTotal } = useOrder();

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

       

      <div className="summary-card2">
              <div className="summary-total">Addon Total: ₱{addonTotal.toLocaleString()}</div>
            </div>

      </div>
    </div>
  );
}