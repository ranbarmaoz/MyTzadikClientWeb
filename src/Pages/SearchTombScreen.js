import { useState, useEffect } from "react";
import Button from "../Components/Button";
import Input from "../Components/Input";
import { useSettings } from "../Hooks/useSettings";
import List from "../Components/List";
import MapComponent from "../Components/MapComponent";
import { fetchKivreiTzadikim, navigate as navigateToTomb } from "../Utils/Api";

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

const SearchTombScreen = () => {
  const settings = useSettings();
  const [tombs, setTombs] = useState([]);
  const [allTombs, setAllTombs] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [mapCenter, setMapCenter] = useState(null);
  const [selectedDesc, setSelectedDesc] = useState(null);
  const [selectedTombLocation, setSelectedTombLocation] = useState(null);

  const filterTombs = (input) => {
    // support passing either a string or an input event
    let searchTerm = "";
    if (typeof input === "string") {
      searchTerm = input;
    } else if (input && input.target) {
      searchTerm = input.target.value;
    }

    if (!searchTerm) {
      setTombs(allTombs);
      return allTombs;
    }

    const normalized = searchTerm.toLowerCase();
    const filtered = allTombs.filter((tomb) =>
      (tomb.name || "").toLowerCase().includes(normalized)
    );
    setTombs(filtered);
    return filtered;
  };

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await fetchKivreiTzadikim();
      // Map API data to expected format if needed
      const mappedLocations = data.map((item) => ({
        id: item.tombId,
        name: item.tombName,
        desc: item.tombDesc,
        status: item.tombStatus,
        location: getCoords(item.location) || getCoords(item),
      }));
      setAllTombs(mappedLocations);
      setTombs(mappedLocations);
      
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

  const toggleExpand = (tombId) => {
    setExpandedId(expandedId === tombId ? null : tombId);
  };

  const handleNavigate = async (tomb) => {
    if (!tomb.location) {
      alert(settings.texts.NO_LOCATION_AVAILABLE || "No location available for this tomb");
      return;
    }
    
    // Update map to show the selected tomb
    setMapCenter(tomb.location);
    setSelectedDesc(`${tomb.name || ""} ${tomb.desc || ""}`);
    setSelectedTombLocation(tomb.location);
    
    try {
      await navigateToTomb({ tombId: tomb.id, location: tomb.location });
    } catch (error) {
      console.error("Navigation error:", error);
      alert(settings.texts.NAVIGATION_FAILED || "Navigation failed. Please try again.");
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh',
      overflow: 'hidden'
    }}>
      {/* Top Half - Search and List */}
      <div style={{ 
        flex: '0 0 50%', 
        display: 'flex', 
        flexDirection: 'column',
        overflow: 'hidden',
        padding: '16px'
      }}>
        <h1 style={{ margin: '0 0 16px 0' }}>{settings.texts.SEARCH_TOMB}</h1>
        <Input
          placeholder={settings.texts.TOMB_NAME}
          onChange={filterTombs}
          style={{ marginBottom: '16px' }}
        />
        <div style={{ flex: 1, overflow: 'auto' }}>
          <List
            items={tombs}
            emptyMessage={settings.texts.NO_TOMBS_FOUND}
            renderItem={(tomb) => {
              const isExpanded = expandedId === tomb.id;
              return (
                <div key={tomb.id} className="tomb-item" style={{ 
                  border: '1px solid #e0e0e0', 
                  borderRadius: '8px', 
                  padding: '8px', 
                  marginBottom: '2px',
                  backgroundColor: '#fff',
                  width: '100%'
                }}>
                  <div 
                    onClick={() => toggleExpand(tomb.id)}
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      cursor: 'pointer',
                      // fontWeight: 600,
                      fontSize: '16px',
                      width: '100%'
                    }}
                  >
                    <div className="tomb-name" style={{ flex: 1 }}>{tomb.name}</div>
                    <span style={{ 
                      fontSize: '10px', 
                      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', 
                      transition: 'transform 0.3s',
                      marginLeft: '8px'
                    }}>
                      ▼
                    </span>
                  </div>
                  
                  {isExpanded && (
                    <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #f0f0f0' }}>
                      {tomb.desc && (
                        <div style={{ marginBottom: '12px', color: '#666', fontSize: '14px' }}>
                          {tomb.desc}
                        </div>
                      )}
                      {tomb.location && (
                        <Button 
                          onClick={() => handleNavigate(tomb)}
                          style={{ 
                            padding: '8px 16px',
                            fontSize: '14px'
                          }}
                        >
                          {settings.texts.SHOW || "Navigate"}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              );
            }}
          />
        </div>
      </div>
    
      <div style={{ 
        flex: '0 0 50%',
        borderTop: '2px solid #e0e0e0'
      }}>
        {mapCenter && (
          <MapComponent
            allLocations={selectedTombLocation ? [{ 
              id: 'selected',
              name: selectedDesc,
              location: selectedTombLocation 
            }] : tombs}
            center={mapCenter}
            selectedDesc={selectedDesc}
            setSelectedDesc={setSelectedDesc}
          />
        )}
      </div>
    </div>
  );
};

export default SearchTombScreen;
