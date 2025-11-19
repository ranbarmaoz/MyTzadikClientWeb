import MapComponent from "../Components/MapComponent";
import ActionCard from "../Components/ActionCard";
import TehillimScreen from "./TehilimScreen";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchKivreiTzadikim } from "../Utils/Api";
import { useSettings } from "../Hooks/useSettings";
import { palette } from "../Hooks/themeSignal";
import {
  FaBook,
  FaInfoCircle,
  FaEnvelope,
  FaMapPin,
  FaWalking,
  FaHistory,
  FaSearch,
  FaYoutube,
  FaCrown
} from "react-icons/fa";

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
  const settings = useSettings();
  const [selectedDesc, setSelectedDesc] = useState(null);
  const [selectedTomb, setSelectedTomb] = useState(null); // NEW: full tomb object for popup
  const [locations, setLocations] = useState([]);
  const [mapCenter, setMapCenter] = useState(null);
  const [showYouTubeModal, setShowYouTubeModal] = useState(false);
  const [showTehillimModal, setShowTehillimModal] = useState(false);
  const [userLocation, setUserLocation] = useState(null); // NEW: user's current location

  const handleNavigate = (goto) => {
    navigate(`/${goto}`);
  };

  const handleYouTubeClick = () => {
    setShowYouTubeModal(true);
  };

  const closeYouTubeModal = () => {
    setShowYouTubeModal(false);
  };

  const handleTehillimClick = () => {
    setShowTehillimModal(true);
  };

  const closeTehillimModal = () => {
    setShowTehillimModal(false);
  };

  // Define action cards with icons and descriptions
  const actionCards = [
    {
      id: 1,
      title: settings.texts.SCREEN_CLOSEST_TOMB || "הקרוב ביותר",
      subtitle: "מצא את הציונים הקרובים למיקום שלך",
      icon: <FaMapPin />,
      goto: "ClosestTombScreen",
    },
    {
      id: 2,
      title: settings.texts.SCREEN_SEARCH_TOMB || "חפש ציון",
      subtitle: "חפש ציון לפי שם או מיקום",
      icon: <FaSearch />,
      goto: "SearchTombScreen",
    },
    {
      id: 3,
      title: settings.texts.SCREEN_PLAN_A_ROUTE || "תכנן מסלול",
      subtitle: "תכנן מסלול ביקור בציונים",
      icon: <FaWalking />,
      goto: "PlanARoute",
    },
    {
      id: 4,
      title: settings.texts.SCREEN_TEHILLIM || "תהילים",
      subtitle: "אמור תהילים לפי הציון",
      icon: <FaBook />,
      action: handleTehillimClick,
      special: "tehillim",
    },
    {
      id: 5,
      title: "סרטון הדרכה",
      subtitle: "למד כיצד להשתמש באפליקציה",
      icon: <FaYoutube />,
      action: handleYouTubeClick,
      special: "youtube",
    },
    {
      id: 6,
      title: "גרסת פרימיום",
      subtitle: "שדרג לגרסה מלאה",
      icon: <FaCrown />,
      goto: "PremiumScreen",
      special: "premium",
    },
    {
      id: 7,
      title: settings.texts.SCREEN_ABOUT_US || "אודותינו",
      subtitle: "למד עלינו ועל הפרויקט",
      icon: <FaInfoCircle />,
      goto: "AboutUs",
    },
    {
      id: 8,
      title: settings.texts.SCREEN_CONTACT_US || "צור קשר",
      subtitle: "נשמח לשמוע ממך",
      icon: <FaEnvelope />,
      goto: "ContactUs",
    },
  ];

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
      // Map API data to expected format with extracted coordinates
      const mappedLocations = data.map((item) => ({
        id: item.tombId,
        name: item.tombName,
        desc: item.tombDesc,
        status: item.tombStatus,
        location: getCoords(item.location) || getCoords(item),
      }));
      setLocations(mappedLocations);

      // Set initial map center to user location or first tomb or default location
      if (!mapCenter) {
        if (userLocation) {
          setMapCenter(userLocation);
        } else if (mappedLocations.length > 0 && mappedLocations[0].location) {
          setMapCenter(mappedLocations[0].location);
        } else {
          // Default to Tel Aviv
          setMapCenter({ lat: 32.0853, lng: 34.7818 });
        }
      }
    };
    fetchLocations();
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        background: 'linear-gradient(to bottom, #f8f9fc 0%, #e8eaf6 100%)',
      }}
    >
      {/* Header - קצר וממוקד */}
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderBottom: '3px solid rgba(255,255,255,0.2)',
          padding: '12px 16px',
          boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
        }}>
          <img
            src="/MyTzadikLogo.jpg"
            alt="myTzadik Logo"
            style={{
              height: '40px',
              width: 'auto',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            }}
          />
          <h1
            style={{
              fontSize: '1.3rem',
              fontWeight: 700,
              color: 'white',
              margin: 0,
              textAlign: 'center',
              textShadow: '0 2px 8px rgba(0,0,0,0.2)',
            }}
          >
            myTzadik - כשGPS פיזי ורוחני נפגשים
          </h1>
        </div>
      </div>

      {/* Action Buttons - שתי שורות מקסימום */}
      <div
        style={{
          background: 'white',
          padding: '12px 16px',
          borderBottom: '2px solid #e8eaf6',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 10,
          }}
        >
          {actionCards.map((card) => {
            const isYouTube = card.special === 'youtube';
            const isPremium = card.special === 'premium';
            const isTehillim = card.special === 'tehillim';
            const baseColor = isYouTube ? '#FF0000' : isPremium ? '#FFD700' : isTehillim ? '#4A90E2' : palette.value.primary.main;

            return (
              <button
                key={card.id}
                onClick={() => card.action ? card.action() : handleNavigate(card.goto)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  padding: '12px 10px',
                  background: 'white',
                  border: `2px solid ${isYouTube ? '#FF0000' : isPremium ? '#FFD700' : isTehillim ? '#4A90E2' : palette.value.primary.light}`,
                  borderRadius: 10,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: palette.value.text,
                  boxShadow: '0 3px 10px rgba(0,0,0,0.08)',
                  minHeight: '75px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = isYouTube
                    ? '#FF0000'
                    : isPremium
                      ? '#FFD700'
                      : isTehillim
                        ? '#4A90E2'
                        : palette.value.primary.main;
                  e.currentTarget.style.borderColor = baseColor;
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                  e.currentTarget.style.boxShadow = `0 8px 24px ${isYouTube ? 'rgba(255,0,0,0.3)' : isPremium ? 'rgba(255,215,0,0.3)' : isTehillim ? 'rgba(74,144,226,0.3)' : 'rgba(102, 126, 234, 0.25)'}`;
                  e.currentTarget.style.color = 'white';
                  const icon = e.currentTarget.querySelector('.icon');
                  if (icon) icon.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.borderColor = isYouTube ? '#FF0000' : isPremium ? '#FFD700' : isTehillim ? '#4A90E2' : palette.value.primary.light;
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                  e.currentTarget.style.color = palette.value.text;
                  const icon = e.currentTarget.querySelector('.icon');
                  if (icon) icon.style.color = baseColor;
                }}
              >
                <span
                  className="icon"
                  style={{
                    fontSize: '1.4rem',
                    color: baseColor,
                    transition: 'color 0.3s ease',
                  }}
                >
                  {card.icon}
                </span>
                <span style={{
                  textAlign: 'center',
                  lineHeight: 1.2,
                  fontSize: '0.85rem',
                }}>{card.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map - הכוכבת עם מסגרת דקורטיבית */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          padding: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 8px 30px rgba(102, 126, 234, 0.2), 0 0 0 1px rgba(102, 126, 234, 0.1)',
          border: '2px solid white',
          position: 'relative',
        }}>
          <MapComponent
            allLocations={locations}
            center={mapCenter}
            selectedDesc={selectedDesc}
            setSelectedDesc={setSelectedDesc}
            selectedTomb={selectedTomb}
            setSelectedTomb={setSelectedTomb}
            showNavigateButton={true}
            autoFitBounds={true}
            userLocation={userLocation}
          />
        </div>
      </div>

      {/* YouTube Modal */}
      {showYouTubeModal && (
        <div
          onClick={closeYouTubeModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: 16,
              padding: '24px',
              maxWidth: '900px',
              width: '100%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              position: 'relative',
            }}
          >
            <button
              onClick={closeYouTubeModal}
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: '#FF0000',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: 36,
                height: 36,
                fontSize: '1.2rem',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              }}
            >
              ×
            </button>
            <h2 style={{
              fontSize: '1.8rem',
              fontWeight: 700,
              color: palette.value.primary.main,
              marginBottom: 20,
              textAlign: 'center',
            }}>
              סרטון הדרכה - כיצד להשתמש באפליקציה
            </h2>
            <div style={{
              position: 'relative',
              paddingBottom: '56.25%',
              height: 0,
              overflow: 'hidden',
              borderRadius: 8,
            }}>
              <iframe
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 'none',
                }}
                src="https://www.youtube.com/embed/CQUD_FWtjhc"
                title="myTzadik Tutorial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p style={{
              marginTop: 16,
              fontSize: '0.9rem',
              color: '#666',
              textAlign: 'center',
            }}>
              הסרטון מסביר את כל התכונות של האפליקציה ואיך להשתמש בהן בצורה מיטבית
            </p>
          </div>
        </div>
      )}

      {/* Tehillim Modal */}
      {showTehillimModal && (
        <div
          onClick={closeTehillimModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: 16,
              padding: '24px',
              maxWidth: '1000px',
              width: '100%',
              height: '90vh',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <button
              onClick={closeTehillimModal}
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: palette.value.primary.main,
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: 36,
                height: 36,
                fontSize: '1.2rem',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                zIndex: 10,
              }}
            >
              ×
            </button>
            <div style={{
              flex: 1,
              position: 'relative',
              overflow: 'auto',
              borderRadius: 8,
            }}>
              <TehillimScreen />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainScreen;
