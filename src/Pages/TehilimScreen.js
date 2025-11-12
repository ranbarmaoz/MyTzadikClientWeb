import React, { useEffect, useState } from "react";
import TehilimData from "../Utils/TehilimData";

const TehillimScreen = () => {
  const [tehilim, setTehilim] = useState([]);

  useEffect(() => {
    // If you want to fetch from API, use fetchData here
    // Otherwise, use local TehilimData
    setTehilim(TehilimData.text || []);
  }, []);

  return (
    <div style={{ padding: 16, maxHeight: "70vh", overflowY: "auto", background: "#fff", borderRadius: 8 }}>
      {tehilim.map((verseSet, setIndex) => (
        <div key={setIndex} style={{ marginBottom: 16 }}>
          {verseSet.map((verse, verseIndex) => (
            <p key={`verse-${setIndex}-${verseIndex}`} style={{ fontSize: 20, marginBottom: 10, textAlign: "center" }}>
              {verse}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default TehillimScreen;
