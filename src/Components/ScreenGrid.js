import React from "react";
import Button from "../Components/Button";
import {
  FaBook,
  FaInfoCircle,
  FaEnvelope,
  FaMapPin,
  FaWalking,
  FaHistory,
  FaSearch
} from "react-icons/fa";
import { palette } from "../Hooks/themeSignal";
import { useSettings } from "../Hooks/useSettings";
import { getAccessToken } from "../Utils/GeneralFunctions";

// Function to get screens array based on settings
const getScreens = (settings) => [
  {
    screenId: 1,
    screenDesc: settings.texts.SCREEN_PLAN_A_ROUTE || "תכנן מסלול",
    goto: "PlanARoute",
    icon: <FaWalking style={{ color: palette.value.primary.main }} />,
    permissionLevel: "guest",
  },
  {
    screenId: 2,
    screenDesc: settings.texts.SCREEN_CLOSEST_TOMB || "הקרוב ביותר",
    goto: "ClosestTombScreen",
    icon: <FaMapPin style={{ color: palette.value.primary.main }} />,
    permissionLevel: "guest",
  },
  {
    screenId: 3,
    screenDesc: settings.texts.SCREEN_SEARCH_TOMB || "חפש ציון",
    goto: "SearchTombScreen",
    icon: <FaSearch style={{ color: palette.value.primary.main }} />,
    permissionLevel: "guest",
  },
  {
    screenId: 4,
    screenDesc: settings.texts.SCREEN_TEHILLIM || "תהילים",
    goto: "TehillimScreen",
    icon: <FaBook style={{ color: palette.value.primary.main }} />,
    permissionLevel: "guest",
  },
  {
    screenId: 5,
    screenDesc: settings.texts.SCREEN_USER_HISTORY || "היסטוריה",
    goto: "UserHistoryScreen",
    icon: <FaHistory style={{ color: palette.value.primary.main }} />,
    permissionLevel: "user",
  },
  // { screenId: 1, screenDesc: "הרחב על הציונים סביבי", goto: "MapScreen", icon: <FaMapMarkedAlt style={{ color: palette.value.primary.main}}/> },
  // { screenId: 6, screenDesc: "השווה בין ציונים - גרסה בתשלום", goto: "MapScreen", icon: <FaBalanceScale /> },
  // { screenId: 6, screenDesc: "השווה בין ציונים", goto: "MapScreen", icon: <FaBalanceScale style={{ color: palette.value.primary.main}}/> },
  {
    screenId: 7,
    screenDesc: settings.texts.SCREEN_ABOUT_US || "אודותינו",
    goto: "AboutUs",
    icon: <FaInfoCircle style={{ color: palette.value.primary.main }} />,
    permissionLevel: "guest",
  },
  {
    screenId: 8,
    screenDesc: settings.texts.SCREEN_CONTACT_US || "צור קשר",
    goto: "ContactUs",
    icon: <FaEnvelope style={{ color: palette.value.primary.main }} />,
    permissionLevel: "guest",
  },
  // { screenId: 10, screenDesc: "היסטוריה", goto: "UserHistoryScreen", icon: <FaHistory style={{ color: palette.value.primary.main}}/> },
];
// export const screens = [
//   { screenId: 1, screenDesc: "הרחב על הציונים סביבי", goto: "MapScreen" },
//   { screenId: 2, screenDesc: "תהילים", goto: "TehillimScreen" },
//   { screenId: 3, screenDesc: "אודותינו", goto: "AboutUs" },
//   { screenId: 4, screenDesc: "צור קשר", goto: "ContactUs" },
//   { screenId: 5, screenDesc: "הקרוב ביותר", goto: "MapScreen" },
// //   { screenId: 6, screenDesc: "השווה בין ציונים - גרסה בתשלום", goto: "MapScreen" },
//   { screenId: 6, screenDesc: "השווה בין ציונים", goto: "MapScreen" },
//   { screenId: 7, screenDesc: "בחר מסלול", goto: "MapScreen" },
// ];

// Props: screens, onNavigate(screen)
const ScreenGrid = ({ onNavigate }) => {
  const settings = useSettings();
  const screens = getScreens(settings);
  const token = getAccessToken();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "12px",
        width: "100%",
        padding: "8px",
      }}
    >
      {screens.map((screen) =>
        screen.permissionLevel === "guest" ||
        (screen.permissionLevel === "user" && token !== "guest-token") ? (
          <Button
            key={screen.screenId}
            variant="none"
            onClick={() => onNavigate(screen.goto)}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              textAlign: "start",
              background: palette.value.surface,
            }}
          >
            <span>{screen.screenDesc}</span>
            <span style={{ marginLeft: "8px", verticalAlign: "middle" }}>
              {screen.icon}
            </span>
          </Button>
        ) : null
      )}
    </div>
  );
};

export default ScreenGrid;
