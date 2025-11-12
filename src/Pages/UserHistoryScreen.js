import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../Hooks/useSettings";
import { palette } from "../Hooks/themeSignal";
import { fetchUserHistory } from "../Utils/Api";

export default function UserHistoryScreen() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const settings = useSettings();

  useEffect(() => {
    const controller = new AbortController();

    fetchUserHistory()
      .then((data) => {
        setHistory(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError")
          setError(err.message || "Failed to load history");
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  function goToMap(item) {
    // prefer passing coordinates and tomb id via state; backend routes may accept /map/:tombId as well
    const coords = {
      lat: item.latitude ?? item.lat ?? item.location?.lat,
      lng: item.longitude ?? item.lng ?? item.location?.lng,
    };
    navigate("/map", {
      state: {
        tombId: item.tombId ?? item.id,
        tombName: item.tombName ?? item.name,
        coords,
      },
    });
  }

  function formatDate(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      return d.toLocaleString();
    } catch {
      return iso;
    }
  }

  const styles = {
    page: {
      padding: 20,
      background: palette?.surface ?? "#fff",
      color: palette?.text ?? "#222",
      minHeight: "100vh",
      boxSizing: "border-box",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    title: {
      fontSize: 22,
      fontWeight: 600,
    },
    count: {
      fontSize: 14,
      color: palette?.muted ?? "#666",
    },
    list: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },
    item: {
      display: "flex",
      flexDirection: "column",
      padding: 12,
      marginBottom: 12,
      borderRadius: 8,
      background: palette?.card ?? "#fafafa",
      boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
    },
    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    tombName: {
      fontSize: 16,
      fontWeight: 600,
      color: palette?.primary ?? "#0a0a0a",
    },
    meta: {
      fontSize: 13,
      color: palette?.muted ?? "#666",
      marginTop: 6,
    },
    notes: {
      marginTop: 8,
      fontSize: 14,
      color: palette?.textSecondary ?? "#333",
    },
    btn: {
      padding: "8px 12px",
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      background: palette?.accent ?? "#1976d2",
      color: palette?.onAccent ?? "#fff",
      fontWeight: 600,
    },
    smallBtn: {
      padding: "6px 10px",
      borderRadius: 6,
      border: "1px solid rgba(0,0,0,0.05)",
      background: palette?.surfaceVariant ?? "#fff",
      color: palette?.primary ?? "#000",
      cursor: "pointer",
    },
    empty: {
      marginTop: 40,
      textAlign: "center",
      color: palette?.muted ?? "#777",
    },
    error: {
      color: "crimson",
      marginBottom: 12,
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <div style={styles.title}>{settings.texts.HISTORY}</div>
          {/* <div style={styles.count}>{history.length}</div> */}
        </div>
        <div>
          {/* <button
            style={styles.smallBtn}
            onClick={() => {
              // simple refresh
              setLoading(true);
              setError(null);
              // trigger useEffect re-run by toggling a state would be ideal; doing a manual fetch here:
              (async function manualRefresh() {
                try {
                  const token = localStorage.getItem("token");
                  const res = await fetch("/api/user/history", {
                    headers: {
                      "Content-Type": "application/json",
                      ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    },
                  });
                  if (!res.ok) {
                    const text = await res.text();
                    throw new Error(text || `HTTP ${res.status}`);
                  }
                  const data = await res.json();
                  setHistory(Array.isArray(data) ? data : []);
                } catch (err) {
                  setError(err.message || "Failed to refresh");
                } finally {
                  setLoading(false);
                }
              })();
            }}
          >
            Refresh
          </button> */}
        </div>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {loading ? (
        <div style={styles.empty}>Loading...</div>
      ) : history.length === 0 ? (
        <div style={styles.empty}>{settings.texts.NO_HISTORY_YET}</div>
      ) : (
        <ul style={styles.list}>
          {history.map((item) => (
            <li key={item.id ?? item.tombId} style={styles.item}>
              <div style={styles.row}>
                <div>
                  <div style={styles.tombName}>
                    {item.tombName ?? item.name ?? "Unknown tomb"}
                  </div>
                  <div style={styles.meta}>
                    {formatDate(item.visitedAt ?? item.date)}
                  </div>
                </div>
                {/* <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <button
                    style={styles.btn}
                    onClick={() => goToMap(item)}
                    aria-label={`View ${item.tombName ?? "tomb"} on map`}
                  >
                    {settings.texts.VIEW_ON_MAP}
                  </button>
                </div> */}
              </div>
              {item.notes ? <div style={styles.notes}>{item.notes}</div> : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
