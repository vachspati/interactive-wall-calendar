"use client";

import { useMemo } from "react";

export default function CalendarGrid({
  month,
  year,
  rangeStart,
  rangeEnd,
  onDayClick,
  onClearSelection,
  holidays,
  today,
  daysWithNotes,
}) {
  const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    // Convert Sunday=0 system to Monday=0 system
    let startDayOfWeek = firstDay.getDay() - 1;
    if (startDayOfWeek < 0) startDayOfWeek = 6;

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];

    // Previous month's trailing days
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      const prevMonth = month === 0 ? 11 : month - 1;
      const prevYear = month === 0 ? year - 1 : year;
      days.push({ day, month: prevMonth, year: prevYear, otherMonth: true });
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      days.push({ day: d, month, year, otherMonth: false });
    }

    // Next month's leading days to fill the grid
    const remaining = 42 - days.length; // Always show 6 rows
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    for (let d = 1; d <= remaining; d++) {
      days.push({ day: d, month: nextMonth, year: nextYear, otherMonth: true });
    }

    return days;
  }, [month, year]);

  const isInRange = (date) => {
    if (!rangeStart || !rangeEnd) return false;
    return date > rangeStart && date < rangeEnd;
  };

  const isRangeStart = (date) => {
    if (!rangeStart) return false;
    return date.getTime() === rangeStart.getTime();
  };

  const isRangeEnd = (date) => {
    if (!rangeEnd) return false;
    return date.getTime() === rangeEnd.getTime();
  };

  const isToday = (day, m, y) => {
    return (
      day === today.getDate() &&
      m === today.getMonth() &&
      y === today.getFullYear()
    );
  };

  const getDayClasses = (dayInfo) => {
    const { day, month: m, year: y, otherMonth } = dayInfo;
    const date = new Date(y, m, day);
    const classes = ["day-cell"];

    if (otherMonth) classes.push("other-month");

    // Day of week in grid (0=Mon, 6=Sun)
    const gridIndex = calendarDays.indexOf(dayInfo);
    const dayOfWeekInGrid = gridIndex % 7;
    if (dayOfWeekInGrid >= 5) classes.push("weekend"); // Sat=5, Sun=6

    if (isToday(day, m, y)) classes.push("today");
    if (!otherMonth && daysWithNotes.has(day)) classes.push("has-note");
    if (isRangeStart(date)) classes.push("range-start");
    if (isRangeEnd(date)) classes.push("range-end");
    if (isInRange(date)) classes.push("in-range");

    const holidayKey = `${m}-${day}`;
    if (holidays[holidayKey] && !otherMonth) classes.push("holiday");

    return classes.join(" ");
  };

  const hasSelection = rangeStart !== null;
  const selectionText = rangeStart && rangeEnd
    ? `${formatDate(rangeStart)} — ${formatDate(rangeEnd)} (${getDaysBetween(rangeStart, rangeEnd)} days)`
    : rangeStart
    ? `Selected: ${formatDate(rangeStart)} — pick end date`
    : "";

  return (
    <div className="grid-section" id="calendar-grid">
      <div className="weekday-header">
        {weekdays.map((wd, i) => (
          <div
            key={wd}
            className={`weekday-label ${i >= 5 ? "weekend" : ""}`}
          >
            {wd}
          </div>
        ))}
      </div>

      <div className="days-grid">
        {calendarDays.map((dayInfo, idx) => {
          const holidayKey = `${dayInfo.month}-${dayInfo.day}`;
          const holiday =
            holidays[holidayKey] && !dayInfo.otherMonth
              ? holidays[holidayKey]
              : null;

          return (
            <div
              key={idx}
              className={getDayClasses(dayInfo)}
              onClick={() =>
                onDayClick(dayInfo.day, dayInfo.month, dayInfo.year)
              }
              id={`day-${dayInfo.month}-${dayInfo.day}`}
            >
              {dayInfo.day}
              {holiday && (
                <>
                  <span className="holiday-dot" />
                  <span className="holiday-tooltip">{holiday}</span>
                </>
              )}
            </div>
          );
        })}
      </div>

      {hasSelection && (
        <div className="selection-info">
          <span className="selection-info-text">{selectionText}</span>
          <button
            className="selection-clear-btn"
            onClick={onClearSelection}
            id="clear-selection"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

function formatDate(d) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function getDaysBetween(start, end) {
  const ms = end.getTime() - start.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24)) + 1;
}
