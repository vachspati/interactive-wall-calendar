"use client";

import { useState, useEffect, useCallback } from "react";
import CalendarHero from "@/components/CalendarHero";
import CalendarGrid from "@/components/CalendarGrid";
import NotesPanel from "@/components/NotesPanel";
import SpiralBinding from "@/components/SpiralBinding";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const HOLIDAYS = {
  "0-1": "New Year's Day",
  "0-26": "Republic Day",
  "1-14": "Valentine's Day",
  "2-17": "St. Patrick's Day",
  "3-14": "Ambedkar Jayanti",
  "4-1": "May Day",
  "7-15": "Independence Day",
  "9-2": "Gandhi Jayanti",
  "9-31": "Halloween",
  "10-14": "Children's Day",
  "11-25": "Christmas",
  "11-31": "New Year's Eve",
};

function getSeasonForMonth(month) {
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "autumn";
  return "winter";
}

export default function Home() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [notes, setNotes] = useState([]);
  const [theme, setTheme] = useState("light");
  const [flipKey, setFlipKey] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("calendar-notes");
    if (savedNotes) {
      try { setNotes(JSON.parse(savedNotes)); } catch {}
    }
    const savedTheme = localStorage.getItem("calendar-theme");
    if (savedTheme) setTheme(savedTheme);
    setIsLoaded(true);
  }, []);

  // Persist notes
  useEffect(() => {
    if (isLoaded) localStorage.setItem("calendar-notes", JSON.stringify(notes));
  }, [notes, isLoaded]);

  // Persist theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (isLoaded) localStorage.setItem("calendar-theme", theme);
  }, [theme, isLoaded]);

  const goToPrevMonth = useCallback(() => {
    setFlipKey((k) => k + 1);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  }, [currentMonth]);

  const goToNextMonth = useCallback(() => {
    setFlipKey((k) => k + 1);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  }, [currentMonth]);

  const goToToday = useCallback(() => {
    setFlipKey((k) => k + 1);
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
  }, [today]);

  const handleDayClick = useCallback(
    (day, month, year) => {
      const clickedDate = new Date(year, month, day);

      if (!rangeStart || (rangeStart && rangeEnd)) {
        setRangeStart(clickedDate);
        setRangeEnd(null);
      } else {
        if (clickedDate < rangeStart) {
          setRangeEnd(rangeStart);
          setRangeStart(clickedDate);
        } else if (clickedDate.getTime() === rangeStart.getTime()) {
          setRangeEnd(clickedDate);
        } else {
          setRangeEnd(clickedDate);
        }
      }
    },
    [rangeStart, rangeEnd]
  );

  const clearSelection = useCallback(() => {
    setRangeStart(null);
    setRangeEnd(null);
  }, []);

  const addNote = useCallback(
    (text) => {
      const noteDate =
        rangeStart && rangeEnd
          ? `${formatShortDate(rangeStart)} – ${formatShortDate(rangeEnd)}`
          : rangeStart
          ? formatShortDate(rangeStart)
          : `${MONTH_NAMES[currentMonth]} ${currentYear}`;

      const newNote = {
        id: Date.now(),
        text,
        date: noteDate,
        month: currentMonth,
        year: currentYear,
        rangeStart: rangeStart ? rangeStart.toISOString() : null,
        rangeEnd: rangeEnd ? rangeEnd.toISOString() : null,
      };
      setNotes((prev) => [newNote, ...prev]);
    },
    [rangeStart, rangeEnd, currentMonth, currentYear]
  );

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const season = getSeasonForMonth(currentMonth);
  const currentNotes = notes.filter(
    (n) => n.month === currentMonth && n.year === currentYear
  );

  // Check which days have notes
  const daysWithNotes = new Set();
  currentNotes.forEach((n) => {
    if (n.rangeStart) {
      const start = new Date(n.rangeStart);
      const end = n.rangeEnd ? new Date(n.rangeEnd) : start;
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          daysWithNotes.add(d.getDate());
        }
      }
    }
  });

  return (
    <div className={`app-wrapper ${isLoaded ? "page-loaded" : ""}`}>
      {/* Animated background orbs */}
      <div className="app-bg" aria-hidden="true">
        <div className="app-bg-orb" />
        <div className="app-bg-orb" />
        <div className="app-bg-orb" />
      </div>

      <header className="app-header">
        <h1 className="app-title">
          <span className="app-title-icon">📅</span>
          Wall <span>Calendar</span>
        </h1>
        <div className="header-controls">
          <button className="header-btn today-btn" onClick={goToToday} id="today-button">
            <span className="btn-dot" />
            Today
          </button>
          <button
            className="header-btn theme-toggle"
            onClick={toggleTheme}
            id="theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </header>

      <div className="calendar-container" id="calendar-main">
        <CalendarHero
          month={currentMonth}
          year={currentYear}
          season={season}
          onPrev={goToPrevMonth}
          onNext={goToNextMonth}
          monthNames={MONTH_NAMES}
        />

        <SpiralBinding />

        <div className="flip-container" key={flipKey}>
          <div className="calendar-body flip-enter">
            <NotesPanel
              notes={currentNotes}
              onAddNote={addNote}
              onDeleteNote={deleteNote}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              monthName={MONTH_NAMES[currentMonth]}
            />
            <CalendarGrid
              month={currentMonth}
              year={currentYear}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              onDayClick={handleDayClick}
              onClearSelection={clearSelection}
              holidays={HOLIDAYS}
              today={today}
              daysWithNotes={daysWithNotes}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function formatShortDate(date) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}
