"use client";

import { useState } from "react";

export default function NotesPanel({
  notes,
  onAddNote,
  onDeleteNote,
  rangeStart,
  rangeEnd,
  monthName,
}) {
  const [noteText, setNoteText] = useState("");

  const handleAdd = () => {
    if (noteText.trim()) {
      onAddNote(noteText.trim());
      setNoteText("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAdd();
    }
  };

  const rangeInfo =
    rangeStart && rangeEnd
      ? `Note will be linked to ${formatShort(rangeStart)} – ${formatShort(rangeEnd)}`
      : rangeStart
      ? `Note will be linked to ${formatShort(rangeStart)}`
      : `General note for ${monthName}`;

  return (
    <aside className="notes-panel" id="notes-panel">
      <div className="notes-header">
        <h3 className="notes-title">Notes</h3>
        {notes.length > 0 && (
          <span className="notes-count">{notes.length}</span>
        )}
      </div>

      <div className="notes-range-info">{rangeInfo}</div>

      <div className="note-input-wrapper">
        <textarea
          className="note-input"
          placeholder="Write a note..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyDown={handleKeyDown}
          id="note-input"
          rows={3}
        />
        <button
          className="note-add-btn"
          onClick={handleAdd}
          disabled={!noteText.trim()}
          id="add-note-btn"
        >
          + Add Note
        </button>
      </div>

      <div className="notes-list" id="notes-list">
        {notes.length === 0 ? (
          <div className="notes-empty">
            <div className="notes-empty-icon">📝</div>
            <div className="notes-empty-text">
              No notes yet for this month.
              <br />
              Select dates and jot something down!
            </div>
          </div>
        ) : (
          notes.map((note) => (
            <div className="note-item" key={note.id}>
              <div className="note-item-date">{note.date}</div>
              <div className="note-item-text">{note.text}</div>
              <button
                className="note-delete-btn"
                onClick={() => onDeleteNote(note.id)}
                aria-label="Delete note"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}

function formatShort(date) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}
