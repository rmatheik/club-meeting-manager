import { useEffect, useState } from "react";

function App() {
  const [clubs, setClubs] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [clubId, setClubId] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  // States for editing
  const [editId, setEditId] = useState(null);
  const [editDate, setEditDate] = useState("");
  const [editDesc, setEditDesc] = useState("");

  // Filter state
  const [filterClub, setFilterClub] = useState("");

  //  Fetch clubs 
  useEffect(() => {
    fetch("http://localhost:5050/api/clubs")
      .then((res) => res.json())
      .then(setClubs)
      .catch((err) => console.error("Error fetching clubs:", err));
  }, []);

  //  Fetch meetings 
  const loadMeetings = () => {
    let url = "http://localhost:5050/api/meetings";
    if (filterClub) url += `?club_id=${filterClub}`;

    fetch(url)
      .then((res) => res.json())
      .then(setMeetings)
      .catch((err) => console.error("Error fetching meetings:", err));
  };

  useEffect(loadMeetings, []);
  useEffect(() => {
    loadMeetings();
  }, [filterClub]); // re-fetch when club filter changes

  //  Add meeting 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!clubId || !description || !date) {
      alert("Please fill in all fields.");
      return;
    }

    await fetch("http://localhost:5050/api/meetings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ club_id: clubId, description, date }),
    });

    setDescription("");
    setDate("");
    setClubId("");
    loadMeetings();
  };

  //  Helper to display club name 
  const getClubName = (id) => {
    const club = clubs.find((c) => c._id === id);
    return club ? club.name : "Unknown Club";
  };

  //  Delete meeting 
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5050/api/meetings/${id}`, { method: "DELETE" });
    loadMeetings();
  };

  //  Start editing a meeting 
  const startEdit = (m) => {
    setEditId(m._id);
    setEditDate(m.date);
    setEditDesc(m.description);
  };

  //  Save edited meeting 
  const saveEdit = async (id) => {
    await fetch(`http://localhost:5050/api/meetings/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: editDate, description: editDesc }),
    });
    setEditId(null);
    loadMeetings();
  };

  //  Reset filter 
  const clearFilter = () => {
    setFilterClub("");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "700px", margin: "auto" }}>
      <h1>Club Meeting Manager</h1>

      {/* Add Meeting Form */}
      <h2>Add New Meeting</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
        <select
          value={clubId}
          onChange={(e) => setClubId(e.target.value)}
          style={{ display: "block", marginBottom: "1rem", width: "100%" }}
        >
          <option value="">Select a club</option>
          {clubs.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ display: "block", marginBottom: "1rem", width: "100%" }}
        />

        <input
          type="text"
          placeholder="Meeting description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: "block", marginBottom: "1rem", width: "100%" }}
        />

        <button type="submit">Add Meeting</button>
      </form>

      {/* Filter Section */}
      <h2>Filter Meetings by Club</h2>
      <select
        value={filterClub}
        onChange={(e) => setFilterClub(e.target.value)}
        style={{ display: "block", marginBottom: "1rem", width: "100%" }}
      >
        <option value="">All Clubs</option>
        {clubs.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>
      <button onClick={clearFilter} style={{ marginBottom: "2rem" }}>
        Reset Filter
      </button>

      {/* Meeting List */}
      <h2>
        {filterClub
          ? `Meetings for ${getClubName(filterClub)}`
          : "All Meetings"}
      </h2>
      <ul>
        {meetings.length === 0 ? (
          <p>No meetings found.</p>
        ) : (
          meetings.map((m) => (
            <li key={m._id}>
              {editId === m._id ? (
                <>
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                  />
                  <input
                    type="text"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                  />
                  <button onClick={() => saveEdit(m._id)}>Save</button>
                  <button onClick={() => setEditId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <strong>{getClubName(m.club_id)}</strong> — {m.date}:{" "}
                  {m.description}{" "}
                  <button onClick={() => startEdit(m)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(m._id)}>Delete</button>
                </>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
