import { useSettings } from "../../src/Hooks/useSettings";
import Card from "../Components/Card";
import Selector from "../Components/Selector";
import { palette, selectPalette } from "../Hooks/themeSignal";
import { getUserName } from "../Utils/GeneralFunctions";

const Header = () => {
  const settings = useSettings();
  console.log("palette in Header:", palette.value);

  // detect direction from settings or fallback
  const dir = settings?.direction || "ltr"; // "ltr" | "rtl"
  const themeOptions = Object.entries(settings?.THEMES).map(([key, label]) => ({
    value: key.toLowerCase(), // or key if your palette uses 'DARK'/'LIGHT'
    label: label, // this is the display text
  }));

  // Mobile layout styles
  const styles = {
    header: {
      color: palette.value.text,
      position: "sticky",
      width: "100vw",
      top: 0,
      display: "flex",
      //flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "auto",
      padding: "8px 0",
      gap: "8px",
    },
    title: {
      margin: 0,
      fontSize: "1.2rem",
      fontWeight: 500,
      textAlign: "center",
    },
    side: {
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
    },
  };

  return (
    <Card>
      <header style={styles.header} dir={dir}>
        {/* User side */}
        <div style={styles.side}>
          <span>{getUserName() || settings.texts.GUEST_USER}</span>
        </div>
        
        <div style={styles.side}>
          <img
            src={settings.logo || "/static/MyTzadikLogo.jpg"}
            alt={settings.texts.APP_NAME || "MyTzadik"}
            style={{ width: 60, height: "auto", cursor: "pointer" }}
            //onClick={() => navigate("/")}
          />
        </div>
        <div style={styles.side}>
          {/* Title */}
          <h1 style={styles.title}>{settings.texts.APP_TITLE}</h1>
        </div>
        {/* <div style={styles.side}>
          <Selector
            value={Object.entries(settings?.THEMES)
              .find(
                ([key]) =>
                  key.toLowerCase() === palette.value.name?.toLowerCase()
              )?.[0]
              ?.toLowerCase()}
            onChange={(theme) => selectPalette(theme)}
            options={Object.entries(settings?.THEMES).map(([key, label]) => ({
              value: key.toLowerCase(),
              label: label,
            }))}
          />
        </div> */}
      </header>
    </Card>
  );
};

export default Header;

// import React from 'react';
// import { useTheme } from '../Hooks/useTheme';
// import { useSettings } from '../Hooks/useSettings';
// import Card from '../Components/Card';

// const Header = () => {
//     const { palette } = useTheme();
//     const settings = useSettings();

//     return (
//         <Card>
//             <header style={{
//                 color: palette.value.value.text,
//                 position: 'sticky',
//                 width: 'calc(100vw - 85px)',
//                 top: 0,
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 height: '60px'
//             }}>
//                 <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 500 }}>{settings.texts.APP_TITLE}</h1>
//             </header>
//         </Card>
//     );
// };

// export default Header;
