import Cards from "../components/Cards";

export default function Restaurants() {
  return (
    <div className="page">
      <h1>Restaurants</h1>

      <div className="filters">
        <input placeholder="Dish (Biryani, Pizza...)" />
        <input placeholder="Location" />
        <input placeholder="Budget (₹)" />
      </div>

      <div className="grid">
        <Cards
          title="Paradise Biryani"
          subtitle="₹250 · 2 km"
          status="Low Crowd"
          phone="+91 98765 43210"
        />

        <Cards
          title="Mehfil Restaurant"
          subtitle="₹300 · 4 km"
          status="High Crowd"
          phone="+91 91234 56789"
        />
      </div>
    </div>
  );
}
