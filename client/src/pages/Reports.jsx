import { useState, useEffect } from "react";

export default function Reports() {
  const [meetings, setMeetings] = useState([]);
  const [filters, setFilters] = useState({ start: "", end: "", club_id: "" });
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5050/api/clubs")
      .then(res => res.json())
      .then(setClubs);
  }, []);

  async function handleSearch() {
    const params = new URLSearchParams(filters);
    const res = await fetch(`http://localhost:5050/api/meetings?${params}`);
    const data = await res.json();
    setMeetings(data);
  }

  return (
    <div>
      <h2>Meeting Report</h2>
      <input type="date" onChange={e => setFilters({ ...filters, start: e.target.value })}/>
      <input type="date" onChange={e => setFilters({ ...filters, end: e.target.value })}/>
      <select onChange={e => setFilters({ ...filters, club_id: e.target.value })}>
        <option>Select Club</option>
        {clubs.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <button onClick={handleSearch}>Generate Report</button>

      <table border="1">
        <thead><tr><th>Date</th><th>Description</th><th>Club</th></tr></thead>
        <tbody>
          {meetings.map(m => (
            <tr key={m._id}>
              <td>{m.date}</td>
              <td>{m.description}</td>
              <td>{m.club_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
