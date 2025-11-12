import MapComponent from "../Components/MapComponent";
import ScreenGrid from "../Components/ScreenGrid";
import { useNavigate } from "react-router-dom";
//import { locations } from "../Utils/MockData";
import { useEffect, useState } from "react";
import { fetchKivreiTzadikim } from "../Utils/Api";

// Helper to extract coordinates from various formats
const getCoords = (t) => {
  if (!t) return null;
  if (t.lat != null && t.lng != null) return { lat: Number(t.lat), lng: Number(t.lng) };
  if (t.latitude != null && t.longitude != null) return { lat: Number(t.latitude), lng: Number(t.longitude) };
  if (t.y != null && t.x != null) return { lat: Number(t.y), lng: Number(t.x) };
  if (t.location) {
    if (t.location.lat != null && t.location.lng != null)
      return { lat: Number(t.location.lat), lng: Number(t.location.lng) };
    if (Array.isArray(t.location.coordinates) && t.location.coordinates.length >= 2)
      return { lat: Number(t.location.coordinates[1]), lng: Number(t.location.coordinates[0]) };
  }
  if (t.position && t.position.lat != null && t.position.lng != null)
    return { lat: Number(t.position.lat), lng: Number(t.position.lng) };
  return null;
};

const MainScreen = () => {
  const navigate = useNavigate();
  const [selectedDesc, setSelectedDesc] = useState(null);
  const [locations, setLocations] = useState([]);
  const [mapCenter, setMapCenter] = useState(null);
  
  const handleNavigate = (goto) => {
    // Use react-router's navigate function
    navigate(`/${goto}`);
  };

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await fetchKivreiTzadikim();
      // Map API data to expected format with extracted coordinates
      const mappedLocations = data.map((item) => ({
        id: item.tombId,
        name: item.tombName,
        desc: item.tombDesc,
        status: item.tombStatus,
        location: getCoords(item.location) || getCoords(item),
      }));
      setLocations(mappedLocations);
      
      // Set initial map center to first tomb or default location
      if (mappedLocations.length > 0 && mappedLocations[0].location) {
        setMapCenter(mappedLocations[0].location);
      } else {
        // Default to Tel Aviv
        setMapCenter({ lat: 32.0853, lng: 34.7818 });
      }
    };
    fetchLocations();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        height: "100%",
      }}
    >
      <ScreenGrid onNavigate={handleNavigate} />
      <MapComponent
        allLocations={locations}
        center={mapCenter}
        selectedDesc={selectedDesc}
        setSelectedDesc={setSelectedDesc}
      />      
    </div>
  );
};

export default MainScreen;
