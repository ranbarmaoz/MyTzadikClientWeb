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
  const [selectedTombForPopup, setSelectedTombForPopup] = useState(null); // NEW: for popup with navigate button

  // New states for autocomplete
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);
  const [filteredTombs, setFilteredTombs] = useState([]);
  const [selectedTomb, setSelectedTomb] = useState(null);

  // NEW: States for route planning
  const [selectedTombsForRoute, setSelectedTombsForRoute] = useState([]);

  // NEW: User location state
  const [userLocation, setUserLocation] = useState(null);

  const filterTombs = (input) => {
    // support passing either a string or an input event
    let search = "";
    if (typeof input === "string") {
      search = input;
    } else if (input && input.target) {
      search = input.target.value;
    }

    setSearchTerm(search);

    if (!search) {
      setFilteredTombs([]);
      setShowDropdown(false);
      setTombs(allTombs);
      return allTombs;
    }

    const normalized = search.toLowerCase();
    const filtered = allTombs.filter((tomb) =>
      (tomb.name || "").toLowerCase().includes(normalized)
    );

    setFilteredTombs(filtered);
    setShowDropdown(true);

    return filtered;
  };

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const location = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setUserLocation(location);
          // Set map center to user location if we don't have one yet
          if (!mapCenter) {
            setMapCenter(location);
          }
        },
        (error) => {
          console.error("Error getting user location:", error);
          // Default to Tel Aviv if geolocation fails
          const defaultLocation = { lat: 32.0853, lng: 34.7818 };
          setUserLocation(defaultLocation);
          if (!mapCenter) {
            setMapCenter(defaultLocation);
          }
        }
      );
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
        location: getCoords(item.location) || getCoords(item),
      }));
      setAllTombs(mappedLocations);
      setTombs(mappedLocations);

      // Set initial map center to first tomb or user location or default location
      if (!mapCenter) {
        if (mappedLocations.length > 0 && mappedLocations[0].location) {
          setMapCenter(mappedLocations[0].location);
        } else if (userLocation) {
          setMapCenter(userLocation);
        } else {
          // Default to Tel Aviv
          setMapCenter({ lat: 32.0853, lng: 34.7818 });
        }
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

  const selectTomb = (tomb) => {
    setSearchTerm(tomb.name);
    setShowDropdown(false);
    setMapCenter(tomb.location);
    setSelectedDesc(`${tomb.name || ""} ${tomb.desc || ""}`);
    setSelectedTombLocation(tomb.location);
    setSelectedTomb(tomb);
  };

  const openGoogleMapsNavigation = (tomb) => {
    if (!tomb.location || !tomb.location.lat || !tomb.location.lng) {
      alert('אין מיקום זמין עבור ציון זה');
      return;
    }

    const destStr = `${tomb.location.lat},${tomb.location.lng}`;
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destStr}&travelmode=driving`;
    window.open(googleMapsUrl, '_blank');
  };

  // NEW: Toggle tomb selection for route planning
  const toggleTombForRoute = (tomb) => {
    const tombId = tomb.id || tomb.tombId;
    const isSelected = selectedTombsForRoute.some(t => (t.id || t.tombId) === tombId);

    if (isSelected) {
      // Remove from selection
      setSelectedTombsForRoute(selectedTombsForRoute.filter(t => (t.id || t.tombId) !== tombId));
    } else {
      // Add to selection (max 8)
      if (selectedTombsForRoute.length >= 8) {
        alert('ניתן לבחור עד 8 ציונים במסלול');
        return;
      }
      setSelectedTombsForRoute([...selectedTombsForRoute, tomb]);
    }
  };

  // NEW: Move tomb up in the route order
  const moveTombUp = (index) => {
    if (index === 0) return; // Already at top
    const newList = [...selectedTombsForRoute];
    [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
    setSelectedTombsForRoute(newList);
  };

  // NEW: Move tomb down in the route order
  const moveTombDown = (index) => {
    if (index === selectedTombsForRoute.length - 1) return; // Already at bottom
    const newList = [...selectedTombsForRoute];
    [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
    setSelectedTombsForRoute(newList);
  };

  // NEW: Open Google Maps with all selected tombs
  const planRouteWithSelectedTombs = () => {
    if (selectedTombsForRoute.length === 0) {
      alert('אנא בחר לפחות ציון אחד למסלול');
      return;
    }

    if (selectedTombsForRoute.length === 1) {
      // If only one tomb, just navigate to it
      const tomb = selectedTombsForRoute[0];
      const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${tomb.location.lat},${tomb.location.lng}&travelmode=driving`;
      window.open(googleMapsUrl, '_blank');
      return;
    }

    // For multiple tombs: use last tomb as destination, all others as waypoints
    const destination = selectedTombsForRoute[selectedTombsForRoute.length - 1];
    const waypoints = selectedTombsForRoute
      .slice(0, -1) // All tombs except the last one
      .map(tomb => `${tomb.location.lat},${tomb.location.lng}`)
      .join('|');

    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination.location.lat},${destination.location.lng}&waypoints=${waypoints}&travelmode=driving`;
    window.open(googleMapsUrl, '_blank');
  };

  // Get selected tomb IDs for MapComponent
  const selectedTombIds = new Set(selectedTombsForRoute.map(t => t.id || t.tombId));

  return (
    <div style={{
        display: 'flex',
        flexDirection: 'row',
        height: '100vh',
        overflow: 'hidden'
      }}>
      {/* Main content area */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
      {/* Search Section */}
      <div style={{
        padding: '16px',
        borderBottom: '2px solid #e8eaf6',
        background: 'white'
      }}>
        <h1 style={{ margin: '0 0 16px 0' }}>{settings.texts.SEARCH_TOMB}</h1>

        {/* Autocomplete Search Box */}
        <div style={{ position: 'relative' }}>
          <Input
            value={searchTerm}
            placeholder={settings.texts.TOMB_NAME}
            onChange={filterTombs}
            onFocus={() => searchTerm && setShowDropdown(true)}
            style={{ marginBottom: '8px' }}
          />

          {/* Autocomplete Dropdown */}
          {showDropdown && filteredTombs.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'white',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              maxHeight: '400px',
              overflowY: 'auto',
              zIndex: 1000
            }}>
              {filteredTombs.slice(0, 8).map((tomb) => (
                <div
                  key={tomb.id}
                  style={{
                    padding: '12px',
                    borderBottom: '1px solid #f0f0f0',
                    transition: 'background 0.2s',
                    background: 'white'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f8f9fc'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <div
                    onClick={() => selectTomb(tomb)}
                    style={{ cursor: 'pointer', marginBottom: '8px' }}
                  >
                    <div style={{ fontWeight: 600, marginBottom: '4px' }}>{tomb.name}</div>
                    {tomb.desc && (
                      <div style={{ fontSize: '12px', color: '#666' }}>{tomb.desc}</div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => {
                        selectTomb(tomb);
                        setShowDropdown(false);
                      }}
                      style={{
                        flex: 1,
                        padding: '6px 12px',
                        background: '#667eea',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: '500'
                      }}
                    >
                      📍 בחר
                    </button>
                    <button
                      onClick={() => {
                        openGoogleMapsNavigation(tomb);
                        setShowDropdown(false);
                      }}
                      style={{
                        flex: 1,
                        padding: '6px 12px',
                        background: '#34A853',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}
                    >
                      🗺️ נווט ב-Maps
                    </button>
                  </div>
                </div>
              ))}

              {filteredTombs.length > 8 && (
                <div style={{
                  padding: '12px',
                  textAlign: 'center',
                  color: '#666',
                  fontSize: '13px',
                  borderTop: '2px solid #e8eaf6'
                }}>
                  +{filteredTombs.length - 8} תוצאות נוספות
                </div>
              )}
            </div>
          )}

          {/* Show All Filtered Results Button */}
          {filteredTombs.length > 0 && (
            <Button
              onClick={() => setShowAllModal(true)}
              style={{
                padding: '8px 16px',
                background: '#667eea',
                color: 'white',
                width: '100%',
                marginBottom: '8px'
              }}
            >
              הראה את כל התוצאות ({filteredTombs.length})
            </Button>
          )}

          {/* Show ALL Tombs Button (always visible) */}
          <Button
            onClick={() => {
              setSearchTerm('');
              setShowDropdown(false);
              setFilteredTombs(allTombs);
              setShowAllModal(true);
            }}
            style={{
              padding: '8px 16px',
              background: '#34A853',
              color: 'white',
              width: '100%'
            }}
          >
            הצג את כל הציונים במערכת ({allTombs.length})
          </Button>
        </div>

        {/* Selected Tomb Info Panel */}
        {selectedTomb && (
          <div style={{
            marginTop: '12px',
            padding: '16px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
            color: 'white',
            position: 'relative'
          }}>
            <button
              onClick={() => setSelectedTomb(null)}
              style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                cursor: 'pointer',
                color: 'white',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ×
            </button>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>
                {selectedTomb.name}
              </div>
              {selectedTomb.desc && (
                <div style={{ fontSize: '14px', opacity: 0.9 }}>
                  {selectedTomb.desc}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button
                onClick={() => {
                  setMapCenter(selectedTomb.location);
                  setSelectedDesc(`${selectedTomb.name || ""} ${selectedTomb.desc || ""}`);
                }}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  background: 'white',
                  color: '#667eea',
                  fontWeight: 'bold'
                }}
              >
                📍 הצג במפה
              </Button>
              <Button
                onClick={() => openGoogleMapsNavigation(selectedTomb)}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  background: '#34A853',
                  color: 'white',
                  fontWeight: 'bold'
                }}
              >
                🗺️ נווט דרך Google Maps
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Map - Full Height */}
      <div style={{ flex: 1 }}>
        {mapCenter && (
          <MapComponent
            allLocations={tombs}
            center={mapCenter}
            selectedDesc={selectedDesc}
            setSelectedDesc={setSelectedDesc}
            selectedTomb={selectedTombForPopup}
            setSelectedTomb={setSelectedTombForPopup}
            showNavigateButton={true}
            selectedIds={selectedTombIds}
            onToggleTomb={toggleTombForRoute}
            userLocation={userLocation}
          />
        )}
      </div>
      </div>

      {/* Side Panel - Selected Tombs for Route - ALWAYS VISIBLE */}
      {selectedTombsForRoute.length > 0 && (
        <div style={{
          width: '340px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderLeft: '2px solid #e8eaf6',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-4px 0 12px rgba(0,0,0,0.1)',
          height: '100vh', // Force full height
        }}>
          <div style={{
            padding: '16px 16px 12px 16px',
            background: 'rgba(255,255,255,0.15)',
            borderBottom: '2px solid rgba(255,255,255,0.2)',
            flexShrink: 0, // Don't shrink this header
          }}>
            <h3 style={{
              margin: '0 0 8px 0',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              ציונים נבחרים למסלול ({selectedTombsForRoute.length}/8)
            </h3>

            {/* Plan Route Button - AT TOP FOR VISIBILITY */}
            <button
              onClick={planRouteWithSelectedTombs}
              style={{
                width: '100%',
                padding: '14px',
                background: '#FFD700',
                color: '#333',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                boxShadow: '0 6px 20px rgba(255, 215, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
                marginBottom: '10px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FFC700';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 215, 0, 0.7)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#FFD700';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 215, 0, 0.5)';
              }}
            >
              <span style={{ fontSize: '20px' }}>🗺️</span>
              <span>תכנן מסלול למסע</span>
            </button>

            <p style={{
              margin: 0,
              fontSize: '12px',
              color: 'rgba(255,255,255,0.85)',
              textAlign: 'center',
            }}>
              השתמש בחצים למטה לשינוי הסדר
            </p>
          </div>

          {/* Selected tombs list - with scroll */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '12px 12px 4px 12px', // Reduced bottom padding
            minHeight: 0, // Important for scroll to work
          }}>
            {selectedTombsForRoute.map((tomb, index) => (
              <div
                key={tomb.id || tomb.tombId}
                style={{
                  background: 'white',
                  borderRadius: '8px',
                  padding: '10px 10px 10px 36px', // Reduced padding
                  marginBottom: index === selectedTombsForRoute.length - 1 ? '4px' : '6px', // Less margin for last item
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  position: 'relative',
                }}
              >
                {/* Remove button */}
                <button
                  onClick={() => toggleTombForRoute(tomb)}
                  style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  title="הסר מהמסלול"
                >
                  ×
                </button>

                {/* Order number and arrows */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px'
                }}>
                  <div style={{
                    fontSize: '14px',
                    color: '#667eea',
                    fontWeight: 'bold'
                  }}>
                    #{index + 1}
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      onClick={() => moveTombUp(index)}
                      disabled={index === 0}
                      style={{
                        background: index === 0 ? '#ccc' : '#667eea',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        width: '28px',
                        height: '28px',
                        cursor: index === 0 ? 'not-allowed' : 'pointer',
                        fontSize: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      title="הזז למעלה"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => moveTombDown(index)}
                      disabled={index === selectedTombsForRoute.length - 1}
                      style={{
                        background: index === selectedTombsForRoute.length - 1 ? '#ccc' : '#667eea',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        width: '28px',
                        height: '28px',
                        cursor: index === selectedTombsForRoute.length - 1 ? 'not-allowed' : 'pointer',
                        fontSize: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      title="הזז למטה"
                    >
                      ↓
                    </button>
                  </div>
                </div>

                {/* Tomb info */}
                <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>
                  {tomb.name}
                </div>
                {tomb.desc && (
                  <div style={{ fontSize: '12px', color: '#666', lineHeight: '1.3' }}>
                    {tomb.desc.substring(0, 50)}{tomb.desc.length > 50 ? '...' : ''}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Clear All Button - AT BOTTOM */}
          <div style={{
            padding: '12px 16px',
            background: 'rgba(255,255,255,0.15)',
            borderTop: '2px solid rgba(255,255,255,0.2)',
            flexShrink: 0,
          }}>
            <button
              onClick={() => setSelectedTombsForRoute([]) }
              style={{
                width: '100%',
                padding: '10px',
                background: 'transparent',
                color: 'white',
                border: '2px solid white',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              נקה הכל
            </button>
          </div>
        </div>
      )}

      {/* Show All Modal */}
      {showAllModal && (
        <div
          onClick={() => setShowAllModal(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: 16,
              maxWidth: '700px',
              width: '100%',
              maxHeight: '80vh',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{
              padding: '20px',
              borderBottom: '2px solid #e8eaf6',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <h2 style={{ margin: 0 }}>כל התוצאות ({filteredTombs.length})</h2>
              <button
                onClick={() => setShowAllModal(false)}
                style={{
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: 36,
                  height: 36,
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                }}
              >
                ×
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
              {filteredTombs.map((tomb) => {
                const isExpanded = expandedId === tomb.id;
                return (
                  <div key={tomb.id} style={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    padding: '12px',
                    marginBottom: '8px',
                    backgroundColor: '#fff',
                  }}>
                    <div
                      onClick={() => toggleExpand(tomb.id)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        fontSize: '16px',
                      }}
                    >
                      <div style={{ flex: 1, fontWeight: 600 }}>{tomb.name}</div>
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
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <Button
                              onClick={() => {
                                selectTomb(tomb);
                                setShowAllModal(false);
                              }}
                              style={{
                                padding: '8px 16px',
                                fontSize: '14px',
                                background: '#667eea',
                                color: 'white'
                              }}
                            >
                              📍 הצג במפה
                            </Button>
                            <Button
                              onClick={() => {
                                openGoogleMapsNavigation(tomb);
                                setShowAllModal(false);
                              }}
                              style={{
                                padding: '8px 16px',
                                fontSize: '14px',
                                background: '#34A853',
                                color: 'white'
                              }}
                            >
                              🗺️ נווט דרך Google Maps
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchTombScreen;
