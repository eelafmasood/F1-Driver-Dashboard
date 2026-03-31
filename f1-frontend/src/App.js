import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState({
    Name: "",
    Age: "",
    Country: "",
    Team: "",
    Points: ""
  });

  // Fetch data
  const getDrivers = () => {
    axios.get("http://localhost:5000/drivers")
      .then(res => setDrivers(res.data));
  };

  useEffect(() => {
    getDrivers();
  }, []);

  // Add driver
  const addDriver = () => {
    axios.post("http://localhost:5000/drivers", form)
      .then(() => getDrivers());
  };

  // Delete driver
  const deleteDriver = (id) => {
    axios.delete(`http://localhost:5000/drivers/${id}`)
      .then(() => getDrivers());
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>F1 Driver Dashboard</h1>

      {/* Form */}
      <input
        placeholder="Name"
        value={form.Name}
        onChange={e => setForm({ ...form, Name: e.target.value })}
      />
      <input
        placeholder="Age"
        type="number"
        value={form.Age}
        onChange={e => setForm({ ...form, Age: e.target.value })}
      />
      <input
        placeholder="Country"
        value={form.Country}
        onChange={e => setForm({ ...form, Country: e.target.value })}
      />
      <input
        placeholder="Team"
        value={form.Team}
        onChange={e => setForm({ ...form, Team: e.target.value })}
      />
      <input
        placeholder="Points"
        type="number"
        value={form.Points}
        onChange={e => setForm({ ...form, Points: e.target.value })}
      />

      <button onClick={addDriver}>Add Driver</button>

      {/* Table */}
      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Team</th>
            <th>Country</th>
            <th>Points</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {drivers.map(d => (
            <tr key={d.DriverID}>
              <td>{d.Name}</td>
              <td>{d.Team}</td>
              <td>{d.Country}</td>
              <td>{d.Points}</td>
              <td>
                <button onClick={() => deleteDriver(d.DriverID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;