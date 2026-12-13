import React, { useEffect, useRef, useState } from "react";
import {
  GoogleMap,
  Marker,
  Polyline,
  useJsApiLoader,
} from "@react-google-maps/api";
import { GiStonePile } from "react-icons/gi";
import { renderToStaticMarkup } from "react-dom/server";
import Button from "./Button";

// locations: [{ lat: number, lng: number, label?: string }]
// center: { lat: number, lng: number } (optional)
const MapComponent = (props) => {
  const {
    // `allLocations`: array of all tomb objects (with id, name, desc, location)
    // `locations` kept for backward compatibility (selected or custom locations)
    locations = [],
    allLocations = null,
    selectedIds = new Set(), // Set or array of selected ids
    onToggleTomb = null, // callback (tomb) => toggle
    center,
    markerIcon,
    selectedDesc,
    setSelectedDesc,
    selectedTomb, // NEW: full tomb object for popup
    setSelectedTomb, // NEW: setter for tomb object
    route,
    routePath = [],
    routePosition = null,
    clearTrigger = 0,
    autoFitBounds = false, // if true, automatically zoom to fit all markers
    showNavigateButton = false, // NEW: show navigate button in popup
    userLocation = null, // NEW: user's current location {lat, lng}
  } = props;

  const GOOGLE_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
  const mapRef = useRef(null);
  const directionsRendererRef = useRef(null);
  const [mapCenter, setMapCenter] = useState(center);

  useEffect(() => {
    setMapCenter(center);
  }, [center]);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_API_KEY,
    libraries: ["geometry", "places", "drawing"],
  });

  // return a beautiful, styled location pin marker with gradients and effects
  const getGrayTombIcon = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="56" viewBox="0 0 44 56">
      <defs>
        <!-- Main gradient for the pin -->
        <linearGradient id="pinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#764ba2;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#5a4b8a;stop-opacity:1" />
        </linearGradient>

        <!-- Inner circle gradient -->
        <radialGradient id="innerCircle" cx="50%" cy="50%">
          <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
          <stop offset="70%" style="stop-color:#f0f0f0;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e0e0e0;stop-opacity:1" />
        </radialGradient>

        <!-- Glow effect -->
        <radialGradient id="pinGlow" cx="50%" cy="40%">
          <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.6" />
          <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0" />
        </radialGradient>

        <!-- Shadow filter -->
        <filter id="pinShadow" x="-50%" y="-50%" width="200%" height="200%">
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

        <!-- Soft glow filter -->
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Outer glow circle -->
      <ellipse cx="22" cy="20" rx="18" ry="16" fill="url(#pinGlow)" opacity="0.5"/>

      <!-- Main location pin shape -->
      <g filter="url(#pinShadow)">
        <!-- Pin body - teardrop shape -->
        <path d="M22 4 C13 4 6 11 6 20 C6 28 12 36 22 50 C32 36 38 28 38 20 C38 11 31 4 22 4 Z"
              fill="url(#pinGrad)"
              stroke="#ffffff"
              stroke-width="2"
              filter="url(#softGlow)"/>

        <!-- Inner white circle -->
        <circle cx="22" cy="19" r="8" fill="url(#innerCircle)" stroke="#5a4b8a" stroke-width="1.5"/>

        <!-- Small decorative dot in center -->
        <circle cx="22" cy="19" r="3" fill="#667eea" opacity="0.8"/>
      </g>

      <!-- Highlight shine on top -->
      <ellipse cx="22" cy="12" rx="8" ry="4" fill="#ffffff" opacity="0.25"/>
    </svg>`;
    const encoded = encodeURIComponent(svg);
    return {
      url: `data:image/svg+xml;charset=UTF-8,${encoded}`,
      scaledSize: { width: 44, height: 56 },
      anchor: { x: 22, y: 56 },
    };
  };

  // Yellow bright tomb icon for selected tombs
  const getYellowFlashingIcon = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="60" viewBox="0 0 48 60">
      <defs>
        <!-- Yellow gradient for the pin -->
        <linearGradient id="yellowPinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#FFD700;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#FFA500;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#FF8C00;stop-opacity:1" />
        </linearGradient>

        <!-- Inner circle gradient -->
        <radialGradient id="yellowInnerCircle" cx="50%" cy="50%">
          <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
          <stop offset="70%" style="stop-color:#FFFACD;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#FFD700;stop-opacity:1" />
        </radialGradient>

        <!-- Glow effect -->
        <radialGradient id="yellowGlow" cx="50%" cy="40%">
          <stop offset="0%" style="stop-color:#FFD700;stop-opacity:0.9" />
          <stop offset="100%" style="stop-color:#FFD700;stop-opacity:0" />
        </radialGradient>

        <!-- Shadow filter -->
        <filter id="yellowShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
          <feOffset dx="0" dy="5" result="offsetblur"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.6"/>
          </feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Outer glow circles (multiple layers for brightness) -->
      <ellipse cx="24" cy="22" rx="22" ry="20" fill="url(#yellowGlow)" opacity="0.8"/>
      <ellipse cx="24" cy="22" rx="20" ry="18" fill="url(#yellowGlow)" opacity="0.6"/>
      <ellipse cx="24" cy="22" rx="18" ry="16" fill="url(#yellowGlow)" opacity="0.4"/>

      <!-- Main location pin shape -->
      <g filter="url(#yellowShadow)">
        <!-- Pin body - teardrop shape -->
        <path d="M24 4 C14 4 6 12 6 22 C6 31 13 40 24 54 C35 40 42 31 42 22 C42 12 34 4 24 4 Z"
              fill="url(#yellowPinGrad)"
              stroke="#ffffff"
              stroke-width="3"/>

        <!-- Inner white circle -->
        <circle cx="24" cy="21" r="9" fill="url(#yellowInnerCircle)" stroke="#FF8C00" stroke-width="2"/>

        <!-- Small decorative dot in center -->
        <circle cx="24" cy="21" r="4" fill="#FFD700" opacity="1"/>
      </g>

      <!-- Highlight shine on top -->
      <ellipse cx="24" cy="13" rx="9" ry="5" fill="#ffffff" opacity="0.5"/>

      <!-- Extra sparkle for emphasis -->
      <circle cx="30" cy="15" r="2" fill="#ffffff" opacity="0.9"/>
    </svg>`;
    const encoded = encodeURIComponent(svg);
    return {
      url: `data:image/svg+xml;charset=UTF-8,${encoded}`,
      scaledSize: { width: 48, height: 60 },
      anchor: { x: 24, y: 60 },
    };
  };

  // Manage directions renderer lifecycle: if route exists, attach renderer; if null, remove it.
  useEffect(() => {
    if (!isLoaded || !window.google) return;
    const map = mapRef.current;
    if (directionsRendererRef.current) {
      try {
        directionsRendererRef.current.setMap(null);
      } catch (e) {}
      directionsRendererRef.current = null;
    }
    if (route && window.google.maps && window.google.maps.DirectionsRenderer) {
      const dr = new window.google.maps.DirectionsRenderer({
        suppressMarkers: true, // we render our own markers
        preserveViewport: true,
      });
      dr.setMap(map);
      try {
        dr.setDirections(route);
        directionsRendererRef.current = dr;
      } catch (e) {
        directionsRendererRef.current = dr;
      }
    }
    return () => {
      if (directionsRendererRef.current) {
        try {
          directionsRendererRef.current.setMap(null);
        } catch (e) {}
        directionsRendererRef.current = null;
      }
    };
  }, [route, isLoaded]);

  // when clearTrigger increments, explicitly remove renderer
  useEffect(() => {
    if (!isLoaded || !window.google) return;
    if (directionsRendererRef.current) {
      try {
        directionsRendererRef.current.setMap(null);
      } catch (e) {}
      directionsRendererRef.current = null;
    }
  }, [clearTrigger, isLoaded]);

  useEffect(() => {
    return () => {
      if (directionsRendererRef.current) {
        try {
          directionsRendererRef.current.setMap(null);
        } catch (e) {}
        directionsRendererRef.current = null;
      }
    };
  }, []);

  // Helper: normalize a tomb object to {id, name, desc, location: {lat,lng}}
  const normalize = (loc) => {
    if (!loc) return null;
    if (loc.location && loc.location.lat != null && loc.location.lng != null) {
      return { ...loc, _pos: { lat: Number(loc.location.lat), lng: Number(loc.location.lng) } };
    }
    if (loc.lat != null && loc.lng != null) return { ...loc, _pos: { lat: Number(loc.lat), lng: Number(loc.lng) } };
    if (loc._coords) return { ...loc, _pos: loc._coords };
    return null;
  };

  // Auto-fit bounds to show all markers
  useEffect(() => {
    if (!autoFitBounds || !isLoaded || !window.google || !mapRef.current) return;

    const sourceLocations = Array.isArray(allLocations) ? allLocations : locations;
    if (sourceLocations.length === 0) return;

    const bounds = new window.google.maps.LatLngBounds();
    let hasValidLocation = false;

    sourceLocations.forEach((loc) => {
      const n = normalize(loc);
      if (n && n._pos) {
        bounds.extend(n._pos);
        hasValidLocation = true;
      }
    });

    if (hasValidLocation) {
      mapRef.current.fitBounds(bounds);

      // Optionally set a max zoom to prevent zooming in too much when there's only one marker
      window.google.maps.event.addListenerOnce(mapRef.current, 'bounds_changed', () => {
        const currentZoom = mapRef.current.getZoom();
        if (currentZoom > 15) {
          mapRef.current.setZoom(15);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFitBounds, isLoaded, allLocations, locations]);

  if (!isLoaded || !mapCenter) {
    return <div>Loading map...</div>;
  }

  // blue marker icon for navigation position
  const blueDot = {
    url:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><circle cx="12" cy="12" r="10" fill="#1976d2" stroke="#fff" stroke-width="2"/></svg>`
      ),
    scaledSize: { width: 24, height: 24 },
    anchor: { x: 12, y: 12 },
  };

  // Pulsing user location marker with animated rings
  const getPulsingUserLocationIcon = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
      <defs>
        <!-- Blue gradient for outer rings -->
        <radialGradient id="blueRing" cx="50%" cy="50%">
          <stop offset="0%" style="stop-color:#4285F4;stop-opacity:0.8" />
          <stop offset="70%" style="stop-color:#4285F4;stop-opacity:0.4" />
          <stop offset="100%" style="stop-color:#4285F4;stop-opacity:0" />
        </radialGradient>

        <!-- Inner dot gradient -->
        <radialGradient id="innerDot" cx="50%" cy="50%">
          <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
          <stop offset="30%" style="stop-color:#4285F4;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#1967D2;stop-opacity:1" />
        </radialGradient>
      </defs>

      <!-- Animated outer ring 1 - largest -->
      <circle cx="40" cy="40" r="30" fill="url(#blueRing)" opacity="0.6">
        <animate attributeName="r" values="30;35;30" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite"/>
      </circle>

      <!-- Animated outer ring 2 - medium -->
      <circle cx="40" cy="40" r="22" fill="url(#blueRing)" opacity="0.7">
        <animate attributeName="r" values="22;27;22" dur="2s" begin="0.3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7;0.3;0.7" dur="2s" begin="0.3s" repeatCount="indefinite"/>
      </circle>

      <!-- Animated outer ring 3 - small -->
      <circle cx="40" cy="40" r="14" fill="url(#blueRing)" opacity="0.8">
        <animate attributeName="r" values="14;19;14" dur="2s" begin="0.6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" begin="0.6s" repeatCount="indefinite"/>
      </circle>

      <!-- Static border circle -->
      <circle cx="40" cy="40" r="11" fill="#4285F4" stroke="#ffffff" stroke-width="3" opacity="0.9"/>

      <!-- Inner pulsing dot -->
      <circle cx="40" cy="40" r="8" fill="url(#innerDot)" stroke="#ffffff" stroke-width="2">
        <animate attributeName="r" values="8;9;8" dur="1.5s" repeatCount="indefinite"/>
      </circle>

      <!-- Center white dot -->
      <circle cx="40" cy="40" r="4" fill="#ffffff" opacity="0.9">
        <animate attributeName="opacity" values="0.9;0.5;0.9" dur="1.5s" repeatCount="indefinite"/>
      </circle>

      <!-- Directional arrow indicator (optional - shows direction if needed) -->
      <path d="M 40 28 L 44 36 L 36 36 Z" fill="#ffffff" opacity="0.8"/>
    </svg>`;

    const encoded = encodeURIComponent(svg);
    return {
      url: `data:image/svg+xml;charset=UTF-8,${encoded}`,
      scaledSize: { width: 80, height: 80 },
      anchor: { x: 40, y: 40 },
    };
  };

  // choose source: allLocations (preferred) or locations (backwards compatibility)
  const sourceLocations = Array.isArray(allLocations) ? allLocations : locations;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "500px",
        marginTop: 16,
      }}
    >
      <GoogleMap
        mapContainerStyle={{
          width: "100%",
          height: "500px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          margin: "8px 0",
        }}
        center={mapCenter}
        zoom={12}
        onLoad={(map) => {
          mapRef.current = map;
        }}
      >
        {/* User's current location with pulsing marker */}
        {userLocation && userLocation.lat && userLocation.lng && (
          <Marker
            position={{ lat: userLocation.lat, lng: userLocation.lng }}
            icon={getPulsingUserLocationIcon()}
            title="המיקום שלך"
            zIndex={1000} // Make sure it's on top
          />
        )}

        {/* Render all tombs (sourceLocations). Selected ones get yellow flashing icon, others get gray icon */}
        {sourceLocations.map((loc, idx) => {
          const n = normalize(loc);
          if (!n || !n._pos) return null;
          const pos = n._pos;
          const id = n.id ?? n.tombId ?? JSON.stringify(pos);
          const isSelected = Array.isArray(selectedIds)
            ? selectedIds.includes(id)
            : selectedIds && selectedIds.has && selectedIds.has(id);
          const iconToUse = isSelected
            ? getYellowFlashingIcon()
            : (n.icon || markerIcon || getGrayTombIcon());

          return (
            <Marker
              key={id || idx}
              position={pos}
              title={n.name || ""}
              icon={iconToUse}
              onClick={() => {
                // If we have a toggle callback (route planning mode), use it instead of showing info
                if (onToggleTomb) {
                  try {
                    onToggleTomb(n);
                    return; // Don't open popup when in route planning mode
                  } catch (e) {}
                }
                // Otherwise, open info popup - support both old (selectedDesc) and new (selectedTomb) APIs
                if (setSelectedTomb) {
                  setSelectedTomb(n);
                }
                if (setSelectedDesc) {
                  setSelectedDesc(`${n.name || ""} ${n.desc || ""}`);
                }
              }}
            />
          );
        })}

        {/* If we don't have DirectionsRenderer or want a simple polyline, render routePath */}
        {routePath && routePath.length > 0 && (
          <Polyline
            path={routePath}
            options={{
              strokeColor: "#1976d2",
              strokeOpacity: 0.9,
              strokeWeight: 5,
            }}
          />
        )}

        {/* Current navigation position marker */}
        {routePosition && <Marker position={routePosition} icon={blueDot} title="Current position" />}
      </GoogleMap>

      {/* Info popup - enhanced with navigate button */}
      {(selectedDesc || selectedTomb) && (
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            background: "#fff",
            padding: "16px",
            borderRadius: "12px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
            zIndex: 10,
            maxWidth: "320px",
            minWidth: "280px",
          }}
        >
          <button
            onClick={() => {
              if (setSelectedDesc) setSelectedDesc(null);
              if (setSelectedTomb) setSelectedTomb(null);
            }}
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: 22,
              color: "#555",
              zIndex: 11,
              fontWeight: "bold",
            }}
            aria-label="Close"
          >
            &#10005;
          </button>
          <div style={{ marginTop: "8px", marginBottom: showNavigateButton && selectedTomb ? "12px" : "0" }}>
            <div style={{ fontWeight: 600, fontSize: "15px", marginBottom: "4px" }}>
              {selectedTomb ? selectedTomb.name : selectedDesc}
            </div>
            {selectedTomb && selectedTomb.desc && (
              <div style={{ fontSize: "13px", color: "#666", lineHeight: "1.4" }}>
                {selectedTomb.desc}
              </div>
            )}
          </div>
          {showNavigateButton && selectedTomb && selectedTomb.location && (
            <Button
              onClick={() => {
                const { lat, lng } = selectedTomb.location;
                const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
                window.open(googleMapsUrl, '_blank');
              }}
              style={{
                width: "100%",
                padding: "10px 16px",
                background: "#34A853",
                color: "white",
                fontWeight: "bold",
                fontSize: "14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "16px" }}>🗺️</span>
              נווט דרך Google Maps
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default MapComponent;
