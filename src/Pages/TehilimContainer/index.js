import React, { useState } from "react";
import TehillimScreen from "../TehilimScreen";
import TehilimByCaracter from "./TehilimByCaracter";
import texts from "../../Constants";
import { FaBookOpen } from "react-icons/fa";
import { OcticonPerson } from "react-icons/octicons"; // Use react-icons/octicons for person icon

const TABS = [
  {
    key: "tehillim",
    label: texts.TEHILIM,
    icon: <FaBookOpen size={20} />,
    component: <TehillimScreen />,
  },
  {
    key: "byCharacter",
    label: texts.TEHILIM_BY_NAME,
    icon: <OcticonPerson size={20} />,
    component: <TehilimByCaracter />,
  },
];

const TehilimContainer = () => {
  const [selectedTab, setSelectedTab] = useState(TABS[0].key);

  const currentTab = TABS.find((tab) => tab.key === selectedTab);

  return (
    <div style={{ width: "100%", maxWidth: 500, margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #eee",
          background: "#fafafa",
          borderRadius: "8px 8px 0 0",
          overflow: "hidden",
        }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSelectedTab(tab.key)}
            style={{
              flex: 1,
              padding: "12px 0",
              background: selectedTab === tab.key ? "#fff" : "#fafafa",
              border: "none",
              borderBottom:
                selectedTab === tab.key
                  ? "2px solid #007bff"
                  : "2px solid transparent",
              color: selectedTab === tab.key ? "#007bff" : "#333",
              fontWeight: 500,
              fontSize: "1rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div
        style={{
          padding: "16px",
          background: "#fff",
          borderRadius: "0 0 8px 8px",
        }}
      >
        {currentTab.component}
      </div>
    </div>
  );
};

export default TehilimContainer;
