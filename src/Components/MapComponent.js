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
    route,
    routePath = [],
    routePosition = null,
    clearTrigger = 0,
  } = props;

  const GOOGLE_API_KEY = "AIzaSyDxC3kgsQHhyjA9Mbh-ZOYVQVKQlZFxRDw";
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

  // return a crisp location pin SVG as a data URL
  const getGrayTombIcon = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24">
      <defs>
        <filter id="ds" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#000" flood-opacity="0.25"/>
        </filter>
      </defs>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 4.97 6.07 10.6 6.5 11.06.2.2.5.2.7 0C12.93 19.6 19 13.97 19 9c0-3.87-3.13-7-7-7z" fill="#e13a10" stroke="#ffffff" stroke-width="0.8" filter="url(#ds)"/>
      <circle cx="12" cy="9" r="2.8" fill="#fff"/>
    </svg>`;
    const encoded = encodeURIComponent(svg);
    return {
      url: `data:image/svg+xml;charset=UTF-8,${encoded}`,
      scaledSize: { width: 36, height: 36 },
      anchor: { x: 18, y: 36 },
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
        {/* Render all tombs (sourceLocations). Selected ones get markerIcon, others get gray icon */}
        {sourceLocations.map((loc, idx) => {
          const n = normalize(loc);
          if (!n || !n._pos) return null;
          const pos = n._pos;
          const id = n.id ?? n.tombId ?? JSON.stringify(pos);
          const isSelected = Array.isArray(selectedIds)
            ? selectedIds.includes(id)
            : selectedIds && selectedIds.has && selectedIds.has(id);
          const iconToUse = isSelected ? (n.icon || markerIcon) : getGrayTombIcon();

          return (
            <Marker
              key={id || idx}
              position={pos}
              title={n.name || ""}
              icon={iconToUse}
              onClick={() => {
                // toggle selection if callback provided
                if (onToggleTomb) {
                  try {
                    onToggleTomb(n);
                  } catch (e) {}
                }
                // open info
                if (setSelectedDesc) setSelectedDesc(`${n.name || ""} ${n.desc || ""}`);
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

      {/* simple info popup */}
      {selectedDesc && (
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            background: "#fff",
            padding: "12px 16px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            zIndex: 10,
            maxWidth: "300px",
          }}
        >
          <button
            onClick={() => setSelectedDesc && setSelectedDesc(null)}
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: 20,
              color: "#555",
              zIndex: 11,
            }}
            aria-label="Close"
          >
            &#10005;
          </button>
          {selectedDesc}
        </div>
      )}
    </div>
  );
};

export default MapComponent;
