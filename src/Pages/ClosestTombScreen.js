import React, { useEffect, useState } from "react";
import MapComponent from "../Components/MapComponent";
import { fetchKivreiTzadikim, navigate } from "../Utils/Api";
import { useSettings } from "../Hooks/useSettings";
import { palette } from "../Hooks/themeSignal";
import Button from "../Components/Button";

function getDistance(lat1, lng1, lat2, lng2) {
  // Haversine formula
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const ClosestTombScreen = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [closestTombs, setClosestTombs] = useState([]);
  const [tombs, setTombs] = useState([]);
  const [mapCenter, setMapCenter] = useState(null);
  const [selectedDesc, setSelectedDesc] = useState(null);
  const [route, setRoute] = useState(null);
  const [numberOfTombAround, setNumberOfTombAround] = useState(3);
  const settings = useSettings();

  // Handle progress change (slider)
  const handleProgressChange = (e) => {
    const value = Math.max(1, Math.min(20, Number(e.target.value)));
    setNumberOfTombAround(value);
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          console.log("✅ מיקום משתמש התקבל:", pos.coords.latitude, pos.coords.longitude);
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setMapCenter({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        (error) => {
          console.error("❌ שגיאה בקבלת מיקום:", error.message);
          console.log("🔄 משתמש במיקום ברירת מחדל: תל אביב");
          setUserLocation({ lat: 32.0853, lng: 34.7818 });
          setMapCenter({ lat: 32.0853, lng: 34.7818 });
        }
      );
    } else {
      console.warn("⚠️ Geolocation לא נתמך בדפדפן");
      setUserLocation({ lat: 32.0853, lng: 34.7818 });
      setMapCenter({ lat: 32.0853, lng: 34.7818 });
    }
  }, []);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const data = await fetchKivreiTzadikim();
        console.log("📡 נתוני ציונים התקבלו מה-API:", data);
        console.log("📊 מספר ציונים:", data?.length || 0);

        // Map API data to expected format if needed
        const mappedLocations = data.map((item) => ({
          id: item.tombId,
          name: item.tombName,
          desc: item.tombDesc,
          status: item.tombStatus,
          location: item.location,
        }));

        console.log("✅ ציונים לאחר מיפוי:", mappedLocations);
        setTombs(mappedLocations);
      } catch (error) {
        console.error("❌ שגיאה בטעינת ציונים:", error);
      }
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    if (tombs.length === 0) {
      console.warn("⚠️ אין ציונים לחישוב מרחק");
      return;
    }
    if (userLocation) {
      console.log("🧮 מחשב מרחקים עבור", tombs.length, "ציונים");
      console.log("📍 מיקום משתמש:", userLocation);

      // Calculate distances
      const sorted = [...tombs]
        .map((tomb) => {
          if (!tomb.location || !tomb.location.lat || !tomb.location.lng) {
            console.warn("⚠️ ציון ללא מיקום:", tomb.name);
            return null;
          }
          return {
            ...tomb,
            distance: getDistance(
              userLocation.lat,
              userLocation.lng,
              tomb.location.lat,
              tomb.location.lng
            ),
          };
        })
        .filter(tomb => tomb !== null)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, numberOfTombAround);

      console.log("🎯 הציונים הקרובים ביותר:", sorted);
      setClosestTombs(sorted);
    }
  }, [userLocation, tombs, numberOfTombAround]);

  // Function to create custom icon with medal colors
  const createMarkerIcon = (position) => {
    let gradientColors, strokeColor, innerColor, centerColor;

    switch (position) {
      case 0: // Gold - 1st place
        gradientColors = {
          start: "#ffd700",
          middle: "#ffed4e",
          end: "#ffb700"
        };
        strokeColor = "#ffb700";
        innerColor = "#fff9e6";
        centerColor = "#ffd700";
        break;
      case 1: // Silver - 2nd place
        gradientColors = {
          start: "#c0c0c0",
          middle: "#e8e8e8",
          end: "#a0a0a0"
        };
        strokeColor = "#a0a0a0";
        innerColor = "#f5f5f5";
        centerColor = "#c0c0c0";
        break;
      case 2: // Bronze - 3rd place
        gradientColors = {
          start: "#cd7f32",
          middle: "#e6a76f",
          end: "#a0522d"
        };
        strokeColor = "#a0522d";
        innerColor = "#f5e6d3";
        centerColor = "#cd7f32";
        break;
      default: // Purple for other positions
        gradientColors = {
          start: "#9b59b6",
          middle: "#8e44ad",
          end: "#7d3c98"
        };
        strokeColor = "#7d3c98";
        innerColor = "#f0e6f5";
        centerColor = "#9b59b6";
    }

    return {
      url:
        "data:image/svg+xml;utf8," +
        encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="44" height="56" viewBox="0 0 44 56">
            <defs>
              <linearGradient id="pinGrad${position}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:${gradientColors.start};stop-opacity:1" />
                <stop offset="50%" style="stop-color:${gradientColors.middle};stop-opacity:1" />
                <stop offset="100%" style="stop-color:${gradientColors.end};stop-opacity:1" />
              </linearGradient>
              <radialGradient id="innerCircle${position}" cx="50%" cy="50%">
                <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
                <stop offset="70%" style="stop-color:${innerColor};stop-opacity:1" />
                <stop offset="100%" style="stop-color:${innerColor};stop-opacity:1" />
              </radialGradient>
              <radialGradient id="pinGlow${position}" cx="50%" cy="40%">
                <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.7" />
                <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0" />
              </radialGradient>
              <filter id="pinShadow${position}" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2.5"/>
                <feOffset dx="0" dy="4" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.4"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="softGlow${position}">
                <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <ellipse cx="22" cy="20" rx="18" ry="16" fill="url(#pinGlow${position})" opacity="0.6"/>
            <g filter="url(#pinShadow${position})">
              <path d="M22 4 C13 4 6 11 6 20 C6 28 12 36 22 50 C32 36 38 28 38 20 C38 11 31 4 22 4 Z"
                    fill="url(#pinGrad${position})"
                    stroke="#ffffff"
                    stroke-width="2"
                    filter="url(#softGlow${position})"/>
              <circle cx="22" cy="19" r="8" fill="url(#innerCircle${position})" stroke="${strokeColor}" stroke-width="1.5"/>
              <circle cx="22" cy="19" r="3" fill="${centerColor}" opacity="0.9"/>
            </g>
            <ellipse cx="22" cy="12" rx="8" ry="4" fill="#ffffff" opacity="0.3"/>
          </svg>
        `),
      scaledSize: { width: 44, height: 56 },
      anchor: { x: 22, y: 56 },
    };
  };

  // Show button handler
  const handleShowTomb = (tomb) => {
    setMapCenter({ lat: tomb.location.lat, lng: tomb.location.lng });
    setSelectedDesc(`${tomb.name || ""} ${tomb.desc || ""}`);
    setRoute(null);
  };

  // Navigate button handler (draw route)
  const handleNavigateToTomb = async (tomb) => {
    setMapCenter({ lat: tomb.location.lat, lng: tomb.location.lng });
    setSelectedDesc(null);
    if (window.google && window.google.maps) {
      const directionsService = new window.google.maps.DirectionsService();
      directionsService.route(
        {
          origin: userLocation,
          destination: tomb.location,
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === window.google.maps.DirectionsStatus.OK) {
            setRoute(result);
          } else {
            setRoute(null);
            alert(settings.texts.ROUTE_NOT_FOUND);
          }
        }
      );
    }
      //tbd navigate in api
      navigate([{
        TombId: tomb.id
      }]);
  };

  // Open Google Maps with navigation
  const openGoogleMapsNavigation = (tomb) => {
    if (!userLocation) {
      alert('ממתין למיקום הנוכחי...');
      return;
    }

    if (!tomb.location || !tomb.location.lat || !tomb.location.lng) {
      alert('אין מיקום זמין עבור ציון זה');
      return;
    }

    // Build Google Maps URL
    const originStr = `${userLocation.lat},${userLocation.lng}`;
    const destStr = `${tomb.location.lat},${tomb.location.lng}`;
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${originStr}&destination=${destStr}&travelmode=driving`;

    // Open in new tab
    window.open(googleMapsUrl, '_blank');

    // Also track navigation in API
    navigate([{
      TombId: tomb.id
    }]);
  };

  return (
    <div
      style={{
          maxWidth: 600,
          margin: "0 auto",
          padding: 16,
          display: "flex",
        flexDirection: "column",
        alignItemst: "center",
        justifyContent: "center",
      }}
    >
      <h2 style={{ textAlign: "center", color:palette.value.text }}>
        {settings.texts.CLOSEST_TOMBS_AROUND_YOU}
      </h2>
      <div
        style={{
          marginBottom: 16,
          display: "flex",
          justifyContent: "space-evenly",
        }}
      >
        <label htmlFor="tomb-slider" style={{ marginRight: 8, color:palette.value.text }}>
          {settings.texts.COUNT_TO_TOMBS_TO_DISPLAY}
        </label>
        <input
          id="tomb-slider"
          type="range"
          min={1}
          max={20}
          value={numberOfTombAround}
          onChange={handleProgressChange}
          style={{ verticalAlign: "middle" }}
        />
        <span style={{ marginLeft: 8, color:palette.value.text }}>{numberOfTombAround}</span>
      </div>
      <MapComponent
        locations={closestTombs.map((tomb, idx) => ({
          ...tomb,
          icon: createMarkerIcon(idx),
        }))}
        center={mapCenter}
        markerIcon={createMarkerIcon(0)}
        selectedDesc={selectedDesc}
        setSelectedDesc={setSelectedDesc}
        route={route}
        autoFitBounds={true}
        userLocation={userLocation}
      />
      <ul style={{ listStyle: "none", padding: 0, marginBottom: 16 }}>
        {closestTombs.map((tomb, idx) => {
          // Define medal styles for top 3 positions
          const getMedalStyle = (position) => {
            switch (position) {
              case 0: // 1st place - Gold
                return {
                  medal: "🥇",
                  background: "linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #ffd700 100%)",
                  border: "3px solid #ffb700",
                  boxShadow: "0 6px 20px rgba(255, 215, 0, 0.4), inset 0 2px 4px rgba(255,255,255,0.3)",
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  padding: "14px 16px",
                  transform: "scale(1.02)",
                };
              case 1: // 2nd place - Silver
                return {
                  medal: "🥈",
                  background: "linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 50%, #c0c0c0 100%)",
                  border: "2.5px solid #a0a0a0",
                  boxShadow: "0 5px 16px rgba(192, 192, 192, 0.35), inset 0 2px 3px rgba(255,255,255,0.25)",
                  fontSize: "1.08rem",
                  fontWeight: 650,
                  padding: "12px 14px",
                };
              case 2: // 3rd place - Bronze
                return {
                  medal: "🥉",
                  background: "linear-gradient(135deg, #cd7f32 0%, #e6a76f 50%, #cd7f32 100%)",
                  border: "2px solid #a0522d",
                  boxShadow: "0 4px 14px rgba(205, 127, 50, 0.3), inset 0 2px 3px rgba(255,255,255,0.2)",
                  fontSize: "1.04rem",
                  fontWeight: 600,
                  padding: "10px 12px",
                };
              default: // Other positions
                return {
                  medal: null,
                  background: "#eaffea",
                  border: "1px solid #ccffcc",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  fontSize: "1rem",
                  fontWeight: 500,
                  padding: "8px 12px",
                };
            }
          };

          const style = getMedalStyle(idx);

          return (
            <li
              key={idx}
              style={{
                marginBottom: 12,
                padding: style.padding,
                background: style.background,
                borderRadius: idx < 3 ? 12 : 8,
                border: style.border,
                fontWeight: style.fontWeight,
                fontSize: style.fontSize,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                boxShadow: style.boxShadow,
                transform: style.transform || "none",
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Shimmer effect for top 3 */}
              {idx < 3 && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "-100%",
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                    animation: "shimmer 3s infinite",
                  }}
                />
              )}

              <span style={{ position: "relative", zIndex: 1 }}>
                <span style={{
                  fontSize: idx < 3 ? "1.4rem" : "1rem",
                  marginRight: 8,
                  fontWeight: "bold",
                }}>
                  {style.medal || `${idx + 1}.`}
                </span>
                <span style={{ fontWeight: idx < 3 ? 700 : 500 }}>
                  {tomb.name} - {tomb.desc}{" "}
                </span>
                <span style={{
                  color: idx === 0 ? "#8b6508" : idx === 1 ? "#505050" : idx === 2 ? "#6b4423" : "#888",
                  fontWeight: idx < 3 ? 600 : 400,
                }}>
                  ({tomb.distance.toFixed(2)} ק"מ)
                </span>
              </span>
              <div style={{ display: "flex", gap: 8, position: "relative", zIndex: 1 }}>
                <Button
                  style={{
                    padding: "6px 14px",
                    background: palette.value.primary.light,
                  }}
                  onClick={() => handleShowTomb(tomb)}
                >
                  {settings.texts.DISPLAY}
                </Button>
                <Button
                  style={{
                    padding: "6px 14px",
                    background: "#34A853",
                    color: "white",
                  }}
                  onClick={() => openGoogleMapsNavigation(tomb)}
                >
                  🗺️ {settings.texts.NAVIGATE}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Add shimmer animation keyframes */}
      <style>{`
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ClosestTombScreen;
