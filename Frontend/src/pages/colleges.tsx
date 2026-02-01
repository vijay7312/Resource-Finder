import { useState } from "react";
import Cards from "../components/Cards";

export default function Colleges() {
  const [region, setRegion] = useState("");

  return (
    <div className="page">
      <h1>🎓 Colleges</h1>

      <select onChange={(e) => setRegion(e.target.value)}>
        <option value="">Select Region</option>
        <option value="north">North India</option>
        <option value="south">South India</option>
      </select>

      {region === "south" && (
        <div className="cards">
          <Cards
            title="IIT Madras"
            subtitle="Chennai"
            status="High Rank"
            phone="—"
          />
        </div>
      )}

      {region === "north" && (
        <div className="cards">
          <Cards
            title="IIT Delhi"
            subtitle="New Delhi"
            status="High Rank"
            phone="—"
          />
        </div>
      )}
    </div>
  );
}
