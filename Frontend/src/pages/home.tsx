import "./home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>
        Wait<span>Smart</span> 🚦
      </h1>

      <p>Smart decisions for 🍽️ Food, 🏥 Health & 🎓 Education</p>

      <div className="home-buttons">
        <Link to="/restaurants">🍔 Restaurants</Link>
        <Link to="/hospitals">🏥 Hospitals</Link>
        <Link to="/colleges">🎓 Colleges</Link>
      </div>

      <div className="floating">
        🍕 🏥 🎓 🍔
      </div>
    </div>
  );
}
