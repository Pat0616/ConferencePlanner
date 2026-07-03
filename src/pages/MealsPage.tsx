import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import MealList from "../components/Meals/MealList";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

function MealsPage() {
  const { mealTotal, mealAttendees, setMealAttendees, orderLines } = useOrder();

  return (
    <div className="page-shell">
      <div className="page-card">
        <Navbar />
        <div className="page-header">
          <div className="page-header-text">
            <h1>Meal Selection</h1>
           
          </div>
      
        </div>

        <div className="section-card">
          <label htmlFor="attendees" className="meal-input">
            <span>Number of People:</span>
            <input
              id="attendees"
              type="number"
              min="1"
              value={mealAttendees}
              onChange={(event) => setMealAttendees(Number(event.target.value))}
            />
          </label>
        </div>

        <MealList />

        <div className="summary-card">
          <h3>Meal Summary</h3>
          <ul className="summary-list">
            {orderLines
              .filter((item) => item.category === "meal")
              .map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span>₱{item.total.toLocaleString()}</span>
                </li>
              ))}
          </ul>
          
        </div>

        <div className="summary-card2">
              <div className="summary-total">Meal Total: ₱{mealTotal.toLocaleString()}</div>
        </div>

      </div>
    </div>
  );
}

export default MealsPage;