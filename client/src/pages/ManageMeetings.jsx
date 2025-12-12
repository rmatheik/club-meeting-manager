import { useState, useEffect } from "react";

export default function ManageMeetings() {
  const [meetings, setMeetings] = useState([]);
  const [form, setForm] = useState({ date: "", description: "", club_id: "" });
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5050/api/meetings")
      .then(res => res.json())
      .then(setMeetings);

    fetch("http://localhost:5050/api/clubs")
      .then(res => res.json())
      .then(setClubs);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch("http://localhost:5050/api/meetings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    window.location.reload();
  }

  return (
    <div>
      <h2>Add Meeting</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="date"
          onChange={e => setForm({ ...form, date: e.target.value })}
        />
        <input
          placeholder="Description"
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
        <select onChange={e => setForm({ ...form, club_id: e.target.value })}>
          <option>Select Club</option>
          {clubs.map(c => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>

      <h3>Existing Meetings</h3>
      <ul>
        {meetings.map(m => (
          <li key={m._id}>{m.description} – {m.date}</li>
        ))}
      </ul>
    </div>
  );
}
