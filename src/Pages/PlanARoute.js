import React, { useEffect, useMemo, useState, useRef } from "react";
import Button from "../Components/Button";
import Input from "../Components/Input";
import { useSettings } from "../Hooks/useSettings";
import MapComponent from "../Components/MapComponent";
import { fetchKivreiTzadikim } from "../Utils/Api";

/* Helpers (robust coords extraction) */
const getCoords = (t) => {
	// try many shapes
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

// Nominatim fallback geocode
const geocodeNominatim = async (q) => {
	if (!q) return null;
	try {
		const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(q)}&email=contact@example.com`;
		const res = await fetch(url);
		if (!res.ok) return null;
		const json = await res.json();
		if (json && json.length) return { lat: parseFloat(json[0].lat), lng: parseFloat(json[0].lon) };
		return null;
	} catch {
		return null;
	}
};

// Use Google Geocoder if available, otherwise fallback to Nominatim
const geocode = async (q) => {
	if (!q) return null;
	if (window.google && window.google.maps && window.google.maps.Geocoder) {
		return new Promise((resolve) => {
			const geocoder = new window.google.maps.Geocoder();
			geocoder.geocode({ address: q }, (results, status) => {
				if (status === "OK" && results && results[0]) {
					resolve({
						lat: results[0].geometry.location.lat(),
						lng: results[0].geometry.location.lng(),
					});
				} else {
					resolve(geocodeNominatim(q));
				}
			});
		});
	}
	return geocodeNominatim(q);
};

const MAX_WAYPOINTS = 8; // keep safe for DirectionsService (adjust as needed)

const PlanARoute = () => {
	const settings = useSettings();

	// Add CSS animation for premium banner
	useEffect(() => {
		const styleTag = document.createElement('style');
		styleTag.innerHTML = `
			@keyframes pulse {
				0%, 100% { opacity: 0.3; transform: scale(1); }
				50% { opacity: 0.5; transform: scale(1.05); }
			}
		`;
		document.head.appendChild(styleTag);
		return () => {
			document.head.removeChild(styleTag);
		};
	}, []);

	// inputs
	const [useCurrentAsStart, setUseCurrentAsStart] = useState(true);
	const [startText, setStartText] = useState("");
	const [endText, setEndText] = useState("");

	// tomb search/filter
	const [tombSearch, setTombSearch] = useState("");

	// data
	const [userLocation, setUserLocation] = useState(null);
	const [allTombs, setAllTombs] = useState([]);
	const [selectedIds, setSelectedIds] = useState(new Set());

	// map / route state
	const [mapCenter, setMapCenter] = useState(null);
	const [selectedDesc, setSelectedDesc] = useState(null);
	const [route, setRoute] = useState(null); // DirectionsResult
	const [routePath, setRoutePath] = useState([]); // array of {lat,lng}
	const [navIndex, setNavIndex] = useState(0);
	const [isAuto, setIsAuto] = useState(false);
	const autoRef = useRef(null);

	// NEW: clear trigger counter to force MapComponent to clear overlays
	const [clearTrigger, setClearTrigger] = useState(0);

	useEffect(() => {
		// get user location
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(
				(pos) => {
					const p = { lat: pos.coords.latitude, lng: pos.coords.longitude };
					setUserLocation(p);
					if (!mapCenter) setMapCenter(p);
				},
				() => {
					const fallback = { lat: 32.0853, lng: 34.7818 };
					setUserLocation(fallback);
					if (!mapCenter) setMapCenter(fallback);
				}
			);
		} else {
			const fallback = { lat: 32.0853, lng: 34.7818 };
			setUserLocation(fallback);
			if (!mapCenter) setMapCenter(fallback);
		}
	}, []); // on mount

	useEffect(() => {
		// fetch tombs
		const fetchData = async () => {
			try {
				const data = await fetchKivreiTzadikim();
				const mapped = (data || []).map((item) => ({
					id: item.tombId,
					name: item.tombName,
					desc: item.tombDesc,
					status: item.tombStatus,
					location: item.location,
					_coords: getCoords(item.location) || getCoords(item),
				}));
				setAllTombs(mapped);
			} catch (e) {
				setAllTombs([]);
			}
		};
		fetchData();
	}, []);

	// filtered tombs by search term
	const filteredTombs = useMemo(() => {
		if (!tombSearch) return allTombs;
		const s = tombSearch.toLowerCase();
		return allTombs.filter((t) => (t.name || "").toLowerCase().includes(s));
	}, [allTombs, tombSearch]);

	// When a DirectionsResult is set, extract overview_path to routePath
	useEffect(() => {
		if (!route || !window.google) {
			setRoutePath([]);
			setNavIndex(0);
			return;
		}
		try {
			const ov = route.routes && route.routes[0] && route.routes[0].overview_path;
			if (ov && Array.isArray(ov)) {
				const path = ov.map((p) => ({ lat: p.lat(), lng: p.lng() }));
				setRoutePath(path);
				setNavIndex(0);
			} else {
				setRoutePath([]);
				setNavIndex(0);
			}
		} catch (e) {
			setRoutePath([]);
		}
	}, [route]);

	// autoplay handler
	useEffect(() => {
		if (isAuto) {
			autoRef.current = setInterval(() => {
				setNavIndex((i) => {
					if (!routePath || routePath.length === 0) return 0;
					const nxt = Math.min(routePath.length - 1, i + 1);
					if (nxt === routePath.length - 1) {
						clearInterval(autoRef.current);
						autoRef.current = null;
						setIsAuto(false);
					}
					return nxt;
				});
			}, 800); // 800ms per step, adjust as needed
		} else {
			if (autoRef.current) {
				clearInterval(autoRef.current);
				autoRef.current = null;
			}
		}
		return () => {
			if (autoRef.current) {
				clearInterval(autoRef.current);
				autoRef.current = null;
			}
		};
	}, [isAuto, routePath]);

	// Clear route and navigation state — now also increments clearTrigger
	const handleClear = () => {
		setStartText("");
		setEndText("");
		setSelectedIds(new Set());
		setRoute(null);
		setRoutePath([]);
		setNavIndex(0);
		setIsAuto(false);
		setSelectedDesc(null);
		// bump clear trigger so MapComponent explicitly clears overlays
		setClearTrigger((c) => c + 1);
		if (userLocation) setMapCenter(userLocation);
	};

	const selectedTombs = useMemo(() => {
		return allTombs.filter((t) => selectedIds.has(t.id));
	}, [allTombs, selectedIds]);

	const toggleSelectTomb = (t) => {
		const newSet = new Set(selectedIds);
		if (newSet.has(t.id)) newSet.delete(t.id);
		else {
			// enforce max waypoints
			if (newSet.size >= MAX_WAYPOINTS) {
				alert(`Max ${MAX_WAYPOINTS} waypoints allowed.`);
				return;
			}
			newSet.add(t.id);
		}
		setSelectedIds(newSet);
	};

	// show tomb on map (centers and opens description)
	const handleShowTomb = (t) => {
		const c = t._coords || getCoords(t.location) || getCoords(t);
		if (!c) return alert("No coords for tomb");
		setMapCenter(c);
		setSelectedDesc(`${t.name || ""} ${t.desc || ""}`);
		setRoute(null);
		setRoutePath([]);
	};

	// Build route using Google DirectionsService (requires google.maps)
	const handleBuildRoute = async () => {
		// origin
		let origin = null;
		if (useCurrentAsStart) {
			if (!userLocation) return alert(settings?.texts?.WAITING_FOR_LOCATION || "Waiting for current location...");
			origin = userLocation;
		} else {
			if (!startText) return alert(settings?.texts?.ENTER_START_OR_CURRENT || "Enter start location or choose current location.");
			const g = await geocode(startText);
			if (!g) return alert(settings?.texts?.COULD_NOT_GEOCODE_START || "Could not geocode start address.");
			origin = g;
		}
		
		// destination - can be from endText OR from a selected tomb
		let destination = null;
		
		// If user provided an end location, use it
		if (endText) {
			const destGeocoded = await geocode(endText);
			if (!destGeocoded) return alert(settings?.texts?.COULD_NOT_GEOCODE_END || "Could not geocode end address.");
			destination = destGeocoded;
		} 
		// If no end location but there are selected tombs, use the first selected tomb as destination
		else if (selectedTombs.length > 0) {
			const firstTomb = selectedTombs[0];
			const tombCoords = firstTomb._coords || getCoords(firstTomb.location) || getCoords(firstTomb);
			if (!tombCoords) return alert(settings?.texts?.NO_COORDS_FOR_TOMB || "No coordinates available for selected tomb.");
			destination = tombCoords;
		}
		// If neither end location nor selected tombs, show error
		else {
			return alert(settings?.texts?.ENTER_END_OR_SELECT_TOMB || "Enter end location or select at least one tomb.");
		}

		// prepare waypoints from selected tombs (exclude the first one if it's used as destination)
		let waypoints = [];
		if (endText) {
			// If user provided end location, all selected tombs are waypoints
			waypoints = selectedTombs
				.map((t) => {
					const c = t._coords || getCoords(t.location) || getCoords(t);
					return c ? { location: c, stopover: true } : null;
				})
				.filter(Boolean);
		} else if (selectedTombs.length > 1) {
			// If using first tomb as destination, rest are waypoints
			waypoints = selectedTombs
				.slice(1)
				.map((t) => {
					const c = t._coords || getCoords(t.location) || getCoords(t);
					return c ? { location: c, stopover: true } : null;
				})
				.filter(Boolean);
		}

		// check google availability
		if (!(window.google && window.google.maps && window.google.maps.DirectionsService)) {
			alert(settings?.texts?.GOOGLE_MAPS_NOT_AVAILABLE || "Google Maps API not available yet. Please wait for the map to load.");
			return;
		}

		const directionsService = new window.google.maps.DirectionsService();

		// call DirectionsService
		directionsService.route(
			{
				origin,
				destination,
				waypoints: waypoints.slice(0, MAX_WAYPOINTS),
				travelMode: window.google.maps.TravelMode.DRIVING,
				// optimizeWaypoints: true, // optional
			},
			(result, status) => {
				if (status === window.google.maps.DirectionsStatus.OK || status === "OK") {
					setRoute(result);
					// center map between origin/destination
					setMapCenter({ lat: (origin.lat + destination.lat) / 2, lng: (origin.lng + destination.lng) / 2 });
					setSelectedDesc(null);
				} else {
					setRoute(null);
					alert(settings?.texts?.COULD_NOT_CALCULATE_ROUTE || "Could not calculate route.");
				}
			}
		);
	};

	// navigation helpers
	const navPrev = () => setNavIndex((i) => Math.max(0, i - 1));
	const navNext = () => setNavIndex((i) => (routePath && routePath.length ? Math.min(routePath.length - 1, i + 1) : i));
	const navStartAuto = () => {
		if (!routePath || routePath.length === 0) return alert("No route to navigate.");
		setIsAuto(true);
	};
	const navStopAuto = () => setIsAuto(false);

	// Open Google Maps with navigation
	const openGoogleMapsNavigation = () => {
		if (!route) return alert("תכנן מסלול קודם");

		// Get origin
		let origin = useCurrentAsStart ? userLocation : null;
		if (!origin && startText) {
			alert("משתמש בכתובת התחלה שהוזנה");
		}

		// Get destination from route
		const lastLeg = route.routes?.[0]?.legs?.[route.routes[0].legs.length - 1];
		const destination = lastLeg?.end_location;

		if (!destination) return alert("לא ניתן למצוא יעד");

		// Build waypoints string
		let waypointsStr = "";
		if (route.routes?.[0]?.legs?.length > 1) {
			const waypoints = route.routes[0].legs.slice(0, -1).map(leg => {
				const loc = leg.end_location;
				return `${loc.lat()},${loc.lng()}`;
			});
			if (waypoints.length > 0) {
				waypointsStr = `&waypoints=${waypoints.join('|')}`;
			}
		}

		// Build origin string
		let originStr = "";
		if (origin) {
			originStr = `${origin.lat},${origin.lng}`;
		} else if (route.routes?.[0]?.legs?.[0]?.start_location) {
			const start = route.routes[0].legs[0].start_location;
			originStr = `${start.lat()},${start.lng()}`;
		}

		// Build Google Maps URL
		const destStr = `${destination.lat()},${destination.lng()}`;
		const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${originStr}&destination=${destStr}${waypointsStr}&travelmode=driving`;

		// Open in new tab
		window.open(googleMapsUrl, '_blank');
	};

	// When routePath or navIndex changes, center map on current nav position
	useEffect(() => {
		if (routePath && routePath.length && mapCenter) {
			const p = routePath[navIndex];
			if (p) setMapCenter(p);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [navIndex, routePath]);

	// small marker icon for selected tombs
	const redMarkerIcon = useMemo(
		() => ({
			url:
				"data:image/svg+xml;utf8," +
				encodeURIComponent(
					`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="14" fill="red" stroke="#fff" stroke-width="2"/></svg>`
				),
			scaledSize: { width: 32, height: 32 },
			anchor: { x: 16, y: 32 },
		}),
		[]
	);

	return (
		<div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 1000, margin: "0 auto", padding: 12 }}>
			<h2>{settings?.texts?.PLAN_A_ROUTE || "Plan a Route"}</h2>

			<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
				<div style={{ minWidth: 260 }}>
					<label style={{ display: "block", marginBottom: 6 }}>
						<input type="checkbox" checked={useCurrentAsStart} onChange={() => setUseCurrentAsStart((v) => !v)} /> {settings?.texts?.USE_CURRENT_LOCATION || "Use current location as start"}
					</label>
					{!useCurrentAsStart && (
						<Input value={startText} onChange={(e) => setStartText(typeof e === "string" ? e : e.target.value)} placeholder={settings?.texts?.ENTER_START_LOCATION || "Start address"} />
					)}
					<Input value={endText} onChange={(e) => setEndText(typeof e === "string" ? e : e.target.value)} placeholder={settings?.texts?.ENTER_END_LOCATION || "End address"} />
					<div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
						<Button onClick={handleBuildRoute}>{settings?.texts?.PLAN_A_ROUTE || "Build Route"}</Button>
						{route && (
							<Button onClick={openGoogleMapsNavigation} style={{ background: "#34A853", color: "white" }}>
								🗺️ פתח ניווט ב-Google Maps
							</Button>
						)}
						<Button onClick={handleClear}>{settings?.texts?.CLEAR || "Clear"}</Button>
					</div>

					<div style={{ marginTop: 8, fontSize: 14, color: "#555" }}>{settings?.texts?.SELECTED_STOPS || "Selected Stops"}: {selectedTombs.length}</div>

					{/* Premium Feature Teaser Banner */}
					<div style={{
						marginTop: 16,
						padding: '20px',
						background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
						borderRadius: 16,
						boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
						color: 'white',
						textAlign: 'right',
						position: 'relative',
						overflow: 'hidden'
					}}>
						{/* Subtle glow effect */}
						<div style={{
							position: 'absolute',
							top: '-50%',
							right: '-50%',
							width: '200%',
							height: '200%',
							background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
							animation: 'pulse 3s ease-in-out infinite',
							pointerEvents: 'none'
						}} />

						{/* Premium icon */}
						<div style={{
							display: 'flex',
							alignItems: 'center',
							gap: 8,
							marginBottom: 12,
							position: 'relative',
							zIndex: 1
						}}>
							<span style={{ fontSize: '24px' }}>✨</span>
							<span style={{
								fontSize: '16px',
								fontWeight: 700,
								background: 'linear-gradient(90deg, #FFD700, #FFA500)',
								WebkitBackgroundClip: 'text',
								WebkitTextFillColor: 'transparent',
								backgroundClip: 'text'
							}}>
								פיצ'ר פרימיום חדש
							</span>
						</div>

						{/* Main text */}
						<div style={{ position: 'relative', zIndex: 1 }}>
							<h3 style={{
								margin: '0 0 12px 0',
								fontSize: '18px',
								fontWeight: 700,
								lineHeight: 1.4
							}}>
								כאן ייפתח בקרוב מיון חכם
							</h3>
							<p style={{
								margin: '0 0 12px 0',
								fontSize: '14px',
								lineHeight: 1.6,
								opacity: 0.95
							}}>
								מיון חכם של ציונים לפי מה שחשוב לך באמת:
							</p>
							<div style={{
								display: 'flex',
								flexWrap: 'wrap',
								gap: 8,
								fontSize: '13px',
								opacity: 0.9
							}}>
								<span style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.2)', borderRadius: 12 }}>💡 תאורת לילה</span>
								<span style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.2)', borderRadius: 12 }}>👥 עזרת נשים</span>
								<span style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.2)', borderRadius: 12 }}>📚 ספרים</span>
								<span style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.2)', borderRadius: 12 }}>🚻 שירותים ציבוריים</span>
								<span style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.2)', borderRadius: 12 }}>✨ ועוד...</span>
							</div>
						</div>
					</div>

					{/* Navigation controls (visible when routePath exists) */}
					{/* {routePath && routePath.length > 0 && (
						<div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
							<div>{settings?.texts?.NAVIGATION || "Navigation:"}</div>
							<button onClick={navPrev} style={{ padding: "6px 10px" }}>{settings?.texts?.PREV || "Prev"}</button>
							<button onClick={navNext} style={{ padding: "6px 10px" }}>{settings?.texts?.NEXT || "Next"}</button>
							{isAuto ? (
								<button onClick={navStopAuto} style={{ padding: "6px 10px" }}>{settings?.texts?.STOP || "Stop"}</button>
							) : (
								<button onClick={navStartAuto} style={{ padding: "6px 10px" }}>{settings?.texts?.START || "Start"}</button>
							)}
							<div style={{ marginLeft: 8, color: "#555" }}>{navIndex + 1}/{routePath.length}</div>
						</div>
					)} */}
				</div>
				
				<div style={{ flex: 1, minWidth: 320 }}>
					<div style={{ marginBottom: 8, fontWeight: "bold" }}>{settings?.texts?.CHOOSE_TOMB_TO_INCLUDE || "Choose tombs to include"} ({settings?.texts?.MAX} {MAX_WAYPOINTS})</div>
					<Input value={tombSearch} onChange={(v) => setTombSearch(typeof v === "string" ? v : v.target.value)} placeholder={settings?.texts?.SEARCH_TOMB || "Search tombs..."} />
					<div style={{ maxHeight: 300, overflow: "auto", border: "1px solid #eee", padding: 8, marginTop: 8 }}>
						{filteredTombs.length === 0 && <div style={{ color: "#666" }}>No tombs</div>}
						{filteredTombs.map((t) => {
							const id = t.id;
							const checked = selectedIds.has(id);
							return (
								<div key={id} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "6px 2px", borderBottom: "1px solid #fafafa" }}>
									<label style={{ display: "flex", gap: 8, alignItems: "center", flex: 1 }}>
										<input type="checkbox" checked={checked} onChange={() => toggleSelectTomb(t)} />
										<div style={{ fontSize: 13 }}>
											<div style={{ fontWeight: 600 }}>{t.name || "Unnamed"}</div>
											{t.desc && <div style={{ color: "#666", fontSize: 12 }}>{t.desc}</div>}
										</div>
									</label>
									<div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
										<button onClick={() => handleShowTomb(t)} style={{ padding: "6px 8px", borderRadius: 6, background: "#007bff", color: "#fff", border: "none", cursor: "pointer" }}>
											{settings?.texts?.SHOW || "Show"}
										</button>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>

			{/* Map: pass all tombs and selection handlers */}
			<div>
				<MapComponent
					allLocations={allTombs.map((t) => ({ ...t, location: t._coords || getCoords(t.location) || getCoords(t) }))}
					selectedIds={selectedIds}
					onToggleTomb={(t) => toggleSelectTomb(t)}
					center={mapCenter || userLocation}
					markerIcon={redMarkerIcon}
					selectedDesc={selectedDesc}
					setSelectedDesc={setSelectedDesc}
					route={route}
					routePath={routePath}
					routePosition={routePath && routePath.length ? routePath[navIndex] : null}
					clearTrigger={clearTrigger}
					userLocation={userLocation}
				/>
			</div>
		</div>
	);
};

export default PlanARoute;
