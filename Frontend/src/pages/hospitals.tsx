import { useState } from "react";

export default function Hospitals() {
  const [query, setQuery] = useState("");

  return (
    <div className="page">
      <h1>🏥 Hospitals</h1>

      <input
        placeholder="Search hospital or location"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query && (
        <p style={{ marginTop: "20px" }}>
          🔍 Searching hospitals near <b>{query}</b>...
        </p>
      )}
    </div>
  );
}
