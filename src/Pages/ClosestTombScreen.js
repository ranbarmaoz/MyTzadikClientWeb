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
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setMapCenter({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => {
          setUserLocation({ lat: 32.0853, lng: 34.7818 });
          setMapCenter({ lat: 32.0853, lng: 34.7818 });
        }
      );
    } else {
      setUserLocation({ lat: 32.0853, lng: 34.7818 });
      setMapCenter({ lat: 32.0853, lng: 34.7818 });
    }
  }, []);

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await fetchKivreiTzadikim();
      // Map API data to expected format if needed
      const mappedLocations = data.map((item) => ({
        id: item.tombId,
        name: item.tombName,
        desc: item.tombDesc,
        status: item.tombStatus,
        location: item.location,
      }));
      setTombs(mappedLocations);
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    if (tombs.length === 0) return;
    if (userLocation) {
      // Calculate distances
      const sorted = [...tombs]
        .map((tomb) => ({
          ...tomb,
          distance: getDistance(
            userLocation.lat,
            userLocation.lng,
            tomb.location.lat,
            tomb.location.lng
          ),
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, numberOfTombAround);
      setClosestTombs(sorted);
    }
  }, [userLocation, tombs, numberOfTombAround]);

  // Custom icon for red marker
  const redMarkerIcon = {
    url:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
          <circle cx="16" cy="16" r="14" fill="red" stroke="#fff" stroke-width="2"/>
          <rect x="10" y="12" width="12" height="8" rx="2" fill="#fff"/>
        </svg>
      `),
    scaledSize: { width: 32, height: 32 },
    anchor: { x: 16, y: 32 },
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
      <ul style={{ listStyle: "none", padding: 0, marginBottom: 16 }}>
        {closestTombs.map((tomb, idx) => (
          <li
            key={idx}
            style={{
              marginBottom: 12,
              padding: "8px 12px",
              background: "#eaffea", // changed to light green
              borderRadius: 8,
              border: "1px solid #ccffcc", // changed to light green border
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <span>
              <span style={{ color: "#d00", marginRight: 8 }}>{idx + 1}.</span>
              {tomb.name} - {tomb.desc}{" "}
              <span style={{ color: "#888" }}>
                ({tomb.distance.toFixed(2)} ק"מ)
              </span>
            </span>
            <div style={{ display: "flex", gap: 8 }}>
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
                  background: palette.value.primary.main,
                }}
                onClick={() => handleNavigateToTomb(tomb)}
              >
                {settings.texts.NAVIGATE}
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <MapComponent
        locations={closestTombs.map((tomb) => ({
          ...tomb,
          icon: redMarkerIcon,
        }))}
        center={mapCenter}
        markerIcon={redMarkerIcon}
        selectedDesc={selectedDesc}
        setSelectedDesc={setSelectedDesc}
        route={route}
      />
    </div>
  );
};

export default ClosestTombScreen;
