import React, { useEffect, useState } from "react";
import { fetchTehilimChapter, fetchAllTehilim, fetchTehilimRange } from "../Utils/Api";
import {
  toHebrewNumber,
  getTodaysDailyChapter,
  getTikkunHaKlaliChapters,
  getTikkunHaKlaliHebrewNames
} from "../Utils/HebrewNumbers";

const TehillimScreen = () => {
  const [tehilim, setTehilim] = useState([]);
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("single"); // "single", "all", "daily", "tikkun"
  const [dailyDate, setDailyDate] = useState(null); // Store the date for daily view

  useEffect(() => {
    loadTehilim();
  }, [selectedChapter, viewMode]);

  const loadTehilim = async () => {
    setLoading(true);
    setError(null);

    try {
      if (viewMode === "all") {
        // Load all 150 chapters
        const allChapters = await fetchAllTehilim();
        setTehilim(allChapters);
      } else if (viewMode === "daily") {
        // Load today's daily chapters range
        const today = new Date();
        const dayOfMonth = today.getDate();
        const monthNames = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
        const formattedDate = `${dayOfMonth} ב${monthNames[today.getMonth()]} ${today.getFullYear()}`;
        setDailyDate(formattedDate);

        const dailyRange = getTodaysDailyChapter();
        const promises = [];
        for (let i = dailyRange.start; i <= dailyRange.end; i++) {
          promises.push(fetchTehilimChapter(i));
        }
        const chapters = await Promise.all(promises);
        setTehilim(chapters);
      } else if (viewMode === "tikkun") {
        // Load Tikkun HaKlali chapters
        const tikkunChapters = getTikkunHaKlaliChapters();
        const promises = tikkunChapters.map(ch => fetchTehilimChapter(ch));
        const chapters = await Promise.all(promises);
        setTehilim(chapters);
      } else {
        // Load single chapter
        const chapterData = await fetchTehilimChapter(selectedChapter);
        setTehilim([chapterData]);
      }
    } catch (err) {
      console.error("Error loading Tehilim:", err);
      setError("שגיאה בטעינת התהילים. אנא נסה שנית.");
    } finally {
      setLoading(false);
    }
  };

  const handleChapterChange = (e) => {
    setSelectedChapter(Number(e.target.value));
  };

  const handlePrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
    }
  };

  const handleNextChapter = () => {
    if (selectedChapter < 150) {
      setSelectedChapter(selectedChapter + 1);
    }
  };

  return (
    <div style={{ padding: 16, maxHeight: "80vh", overflowY: "auto", background: "#fff", borderRadius: 8 }}>
      {/* Header with controls */}
      <div style={{
        position: "sticky",
        top: 0,
        background: "#fff",
        padding: "16px 0",
        borderBottom: "2px solid #4A90E2",
        marginBottom: 20,
        zIndex: 10
      }}>
        <h2 style={{ textAlign: "center", color: "#4A90E2", marginBottom: 16 }}>תהילים - ספר התהלים</h2>

        {/* View Mode Toggle */}
        <div style={{ textAlign: "center", marginBottom: 16, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px" }}>
          <button
            onClick={() => setViewMode("single")}
            style={{
              padding: "8px 16px",
              background: viewMode === "single" ? "#4A90E2" : "#fff",
              color: viewMode === "single" ? "#fff" : "#4A90E2",
              border: "2px solid #4A90E2",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 16,
              fontWeight: "bold"
            }}
          >
            פרק בודד
          </button>
          <button
            onClick={() => setViewMode("daily")}
            style={{
              padding: "8px 16px",
              background: viewMode === "daily" ? "#4A90E2" : "#fff",
              color: viewMode === "daily" ? "#fff" : "#4A90E2",
              border: "2px solid #4A90E2",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 16,
              fontWeight: "bold"
            }}
          >
            פרק היומי
          </button>
          <button
            onClick={() => setViewMode("tikkun")}
            style={{
              padding: "8px 16px",
              background: viewMode === "tikkun" ? "#4A90E2" : "#fff",
              color: viewMode === "tikkun" ? "#fff" : "#4A90E2",
              border: "2px solid #4A90E2",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 16,
              fontWeight: "bold"
            }}
          >
            תיקון הכללי
          </button>
          <button
            onClick={() => setViewMode("all")}
            style={{
              padding: "8px 16px",
              background: viewMode === "all" ? "#4A90E2" : "#fff",
              color: viewMode === "all" ? "#fff" : "#4A90E2",
              border: "2px solid #4A90E2",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 16,
              fontWeight: "bold"
            }}
          >
            כל התהילים
          </button>
        </div>

        {/* Chapter Selector - only show in single mode */}
        {viewMode === "single" && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
            <button
              onClick={handlePrevChapter}
              disabled={selectedChapter === 1}
              style={{
                padding: "8px 16px",
                background: selectedChapter === 1 ? "#ccc" : "#4A90E2",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: selectedChapter === 1 ? "not-allowed" : "pointer",
                fontSize: 16
              }}
            >
              ←
            </button>

            <select
              value={selectedChapter}
              onChange={handleChapterChange}
              style={{
                padding: "8px 16px",
                fontSize: 16,
                border: "2px solid #4A90E2",
                borderRadius: 8,
                cursor: "pointer",
                textAlign: "center"
              }}
            >
              {Array.from({ length: 150 }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num}>
                  פרק {toHebrewNumber(num)}
                </option>
              ))}
            </select>

            <button
              onClick={handleNextChapter}
              disabled={selectedChapter === 150}
              style={{
                padding: "8px 16px",
                background: selectedChapter === 150 ? "#ccc" : "#4A90E2",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: selectedChapter === 150 ? "not-allowed" : "pointer",
                fontSize: 16
              }}
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: "center", padding: 40, fontSize: 20, color: "#4A90E2" }}>
          טוען תהילים...
        </div>
      )}

      {/* Error State */}
      {error && (
        <div style={{ textAlign: "center", padding: 40, fontSize: 18, color: "#e74c3c" }}>
          {error}
        </div>
      )}

      {/* Daily Date Header - only show in daily mode */}
      {viewMode === "daily" && dailyDate && !loading && !error && (
        <div style={{
          textAlign: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "#fff",
          padding: "20px",
          borderRadius: 12,
          marginBottom: 30,
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ margin: 0, fontSize: 28, fontWeight: "bold" }}>
            היום: {dailyDate}
          </h2>
          <p style={{ margin: "10px 0 0 0", fontSize: 18, opacity: 0.9 }}>
            פרקי תהילים ליום זה: {toHebrewNumber(tehilim[0]?.chapter)} - {toHebrewNumber(tehilim[tehilim.length - 1]?.chapter)}
          </p>
        </div>
      )}

      {/* Tehilim Content */}
      {!loading && !error && tehilim.map((chapter) => (
        <div key={chapter.chapter} style={{ marginBottom: 40 }}>
          <h3 style={{
            textAlign: "center",
            color: "#4A90E2",
            fontSize: 24,
            marginBottom: 20,
            borderBottom: "1px solid #ddd",
            paddingBottom: 10
          }}>
            פרק {toHebrewNumber(chapter.chapter)}
          </h3>

          {Array.isArray(chapter.text) && chapter.text.map((verse, verseIndex) => (
            <p
              key={`verse-${chapter.chapter}-${verseIndex}`}
              style={{
                fontSize: 20,
                marginBottom: 12,
                textAlign: "center",
                lineHeight: 1.8,
                color: "#333"
              }}
            >
              <span style={{ color: "#4A90E2", fontWeight: "bold", marginLeft: 8 }}>
                {verseIndex + 1}
              </span>
              {verse}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default TehillimScreen;
