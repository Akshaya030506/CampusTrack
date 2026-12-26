
import { useState, useEffect } from "react";

function StudyTracker() {
  const [sessions, setSessions] = useState(() => {
    const savedSessions = localStorage.getItem("campustrack_study_sessions");
    return savedSessions ? JSON.parse(savedSessions) : [];
  });

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "campustrack_study_sessions",
      JSON.stringify(sessions)
    );
  }, [sessions]);

  const totalHours = sessions.reduce(
    (total, session) => total + Number(session.duration),
    0
  );

  const totalSubjects = new Set(
    sessions.map((session) => session.subject.toLowerCase())
  ).size;

  function resetForm() {
    setSubject("");
    setTopic("");
    setDate("");
    setDuration("");
    setNotes("");
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!subject.trim() || !topic.trim() || !date || !duration) {
      alert("Please fill all required fields.");
      return;
    }

    if (!Number.isFinite(Number(duration)) || Number(duration) <= 0) {
      alert("Please enter a valid study duration.");
      return;
    }

    const sessionData = {
      id: editingId || Date.now(),
      subject: subject.trim(),
      topic: topic.trim(),
      date,
      duration: Number(duration),
      notes: notes.trim()
    };

    if (editingId) {
      setSessions(
        sessions.map((session) =>
          session.id === editingId ? sessionData : session
        )
      );
    } else {
      setSessions([...sessions, sessionData]);
    }

    resetForm();
  }

  function editSession(session) {
    setSubject(session.subject);
    setTopic(session.topic);
    setDate(session.date);
    setDuration(String(session.duration));
    setNotes(session.notes);
    setEditingId(session.id);
  }

  function deleteSession(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this study session?"
    );

    if (confirmDelete) {
      setSessions(sessions.filter((session) => session.id !== id));
    }
  }

  return (
    <div className="study-page">
      <div className="study-header">
        <h1>Study Tracker</h1>
        <p>Monitor your daily study hours and progress.</p>
      </div>

      <div className="study-stats">
        <div className="study-stat-card">
          <h3>Total Sessions</h3>
          <p>{sessions.length}</p>
        </div>

        <div className="study-stat-card">
          <h3>Total Study Hours</h3>
          <p>{totalHours.toFixed(1)}</p>
        </div>

        <div className="study-stat-card">
          <h3>Subjects Studied</h3>
          <p>{totalSubjects}</p>
        </div>
      </div>

      <div className="study-form-container">
        <h2>{editingId ? "Edit Study Session" : "Add Study Session"}</h2>

        <form className="study-form" onSubmit={handleSubmit}>
          <div className="study-form-row">
            <input
              type="text"
              placeholder="Subject name"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Topic studied"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />
          </div>

          <div className="study-form-row">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Duration in hours"
              min="0.1"
              step="0.1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
            />
          </div>

          <textarea
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="3"
          />

          <div className="study-form-buttons">
            <button type="submit">
              {editingId ? "Update Session" : "Add Session"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="study-list-container">
        <h2>Study History</h2>

        {sessions.length === 0 ? (
          <p className="study-empty">
            No study sessions added yet. Start tracking your study hours!
          </p>
        ) : (
          <div className="study-list">
            {sessions.map((session) => (
              <div className="study-session" key={session.id}>
                <div className="study-session-details">
                  <h3>{session.subject}</h3>
                  <p><strong>Topic:</strong> {session.topic}</p>
                  <p><strong>Date:</strong> {session.date}</p>
                  <p><strong>Duration:</strong> {session.duration} hours</p>

                  {session.notes && (
                    <p><strong>Notes:</strong> {session.notes}</p>
                  )}
                </div>

                <div className="study-actions">
                  <button
                    type="button"
                    onClick={() => editSession(session)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteSession(session.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudyTracker;
