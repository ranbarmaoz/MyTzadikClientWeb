import React, { useState } from "react";

// Example character list
const characters = [
  "אברהם",
  "יצחק",
  "יעקב",
  "משה",
  "אהרן",
  "דוד",
  // ...add more names as needed
];

const TehilimByCaracter = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2>בחר שם לקריאת תהילים</h2>
      <ul style={{ padding: 0, listStyle: "none" }}>
        {characters.map((name) => (
          <li key={name} style={{ marginBottom: 8 }}>
            <button
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "4px",
                border: selected === name ? "2px solid #007bff" : "1px solid #eee",
                background: selected === name ? "#e6f0ff" : "#fafafa",
                cursor: "pointer",
                fontWeight: 500,
              }}
              onClick={() => setSelected(name)}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <div style={{ marginTop: 16, fontWeight: 500 }}>
          תהילים עבור: {selected}
          {/* Add your logic to display Tehilim for the selected name here */}
        </div>
      )}
    </div>
  );
};

export default TehilimByCaracter;
