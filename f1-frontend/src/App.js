import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const initialForm = {
  Name: "",
  Age: "",
  Country: "",
  Team: "",
  CarNumber: "",
  Championships: "",
  Points: "",
  Wins: "",
  Podiums: "",
  Status: "Active",
  DebutYear: "2019"
};

function App() {
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [teamFilter, setTeamFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState("");

  const getDrivers = () => {
    axios.get("http://localhost:5000/drivers")
      .then(res => setDrivers(res.data))
      .catch(() => setDrivers([]));
  };

  useEffect(() => {
    getDrivers();
  }, []);

  const showMessage = (message) => {
    setStatusMessage(message);
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const saveDriver = () => {
    const payload = {
      ...form,
      Age: Number(form.Age) || 0,
      CarNumber: Number(form.CarNumber) || 0,
      Championships: Number(form.Championships) || 0,
      Points: Number(form.Points) || 0,
      Wins: Number(form.Wins) || 0,
      Podiums: Number(form.Podiums) || 0,
      DebutYear: Number(form.DebutYear) || 0,
    };

    if (editingId) {
      axios.put(`http://localhost:5000/drivers/${editingId}`, payload)
        .then(() => {
          getDrivers();
          resetForm();
          showMessage("Driver updated successfully");
        })
        .catch(() => showMessage("Unable to update driver"));
    } else {
      axios.post("http://localhost:5000/drivers", payload)
        .then(() => {
          getDrivers();
          resetForm();
          showMessage("Driver added successfully");
        })
        .catch(() => showMessage("Unable to save driver"));
    }
  };

  const deleteDriver = (id) => {
    axios.delete(`http://localhost:5000/drivers/${id}`)
      .then(() => {
        getDrivers();
        showMessage("Driver removed successfully");
      })
      .catch(() => showMessage("Unable to delete driver"));
  };

  const editDriver = (driver) => {
    setForm({
      Name: driver.Name || "",
      Age: driver.Age || "",
      Country: driver.Country || "",
      Team: driver.Team || "",
      CarNumber: driver.CarNumber || "",
      Championships: driver.Championships || "",
      Points: driver.Points || "",
      Wins: driver.Wins || "",
      Podiums: driver.Podiums || "",
      Status: driver.Status || "Active",
      DebutYear: driver.DebutYear || "2019"
    });
    setEditingId(driver.DriverID);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter drivers based on search and filters
  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch = searchTerm === "" ||
      driver.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.Team.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.Country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "" || driver.Status === statusFilter;
    const matchesTeam = teamFilter === "" || driver.Team.toLowerCase().includes(teamFilter.toLowerCase());
    const matchesCountry = countryFilter === "" || driver.Country.toLowerCase().includes(countryFilter.toLowerCase());
    return matchesSearch && matchesStatus && matchesTeam && matchesCountry;
  });

  return (
    <div className="app-container">
      <header className="hero">
        <div>
          <p className="eyebrow">F1 Drivers Dashboard</p>
          <h1>Simple React + Node + SQL CRUD</h1>
          <p className="hero-copy">
            Add drivers, edit records, and see a polished table with actions.
          </p>
        </div>
        <div className="hero-status">
          <span className="hero-pill">{drivers.length} drivers loaded</span>
        </div>
      </header>

      <section className="panel form-panel">
        <div className="panel-header">
          <div>
            <h2>Add Driver</h2>
            <p className="panel-meta">Fill in all fields and submit to save driver data.</p>
          </div>
          <span className="panel-badge">{editingId ? "Editing mode" : "Create mode"}</span>
        </div>

        {statusMessage && <div className="toast">{statusMessage}</div>}

        <div className="form-grid">
          <input
            className="input-field"
            placeholder="Name"
            value={form.Name}
            onChange={e => setForm({ ...form, Name: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Age"
            type="number"
            value={form.Age}
            onChange={e => setForm({ ...form, Age: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Country"
            value={form.Country}
            onChange={e => setForm({ ...form, Country: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Team"
            value={form.Team}
            onChange={e => setForm({ ...form, Team: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Car Number"
            type="number"
            value={form.CarNumber}
            onChange={e => setForm({ ...form, CarNumber: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Championships"
            type="number"
            value={form.Championships}
            onChange={e => setForm({ ...form, Championships: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Points"
            type="number"
            value={form.Points}
            onChange={e => setForm({ ...form, Points: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Wins"
            type="number"
            value={form.Wins}
            onChange={e => setForm({ ...form, Wins: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Podiums"
            type="number"
            value={form.Podiums}
            onChange={e => setForm({ ...form, Podiums: e.target.value })}
          />
          <select
            className="input-field"
            value={form.Status}
            onChange={e => setForm({ ...form, Status: e.target.value })}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select
            className="input-field"
            value={form.DebutYear}
            onChange={e => setForm({ ...form, DebutYear: e.target.value })}
          >
            {Array.from({ length: 15 }, (_, index) => 2010 + index).map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="action-row">
          <button className="primary-btn" onClick={saveDriver}>
            {editingId ? "Save Changes" : "Add Driver"}
          </button>
          {editingId && (
            <button className="secondary-btn" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </section>

      <section className="panel table-panel">
        <div className="panel-header">
          <div>
            <h2>Drivers</h2>
            <p className="panel-meta">Current table of drivers with edit and delete actions.</p>
          </div>
          <span className="driver-count">{filteredDrivers.length} drivers</span>
        </div>

        <div className="filters-row">
          <input
            className="input-field search-input"
            placeholder="Search by Name, Team, or Country"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <select
            className="input-field filter-select"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <input
            className="input-field filter-input"
            placeholder="Filter by Team"
            value={teamFilter}
            onChange={e => setTeamFilter(e.target.value)}
          />
          <input
            className="input-field filter-input"
            placeholder="Filter by Country"
            value={countryFilter}
            onChange={e => setCountryFilter(e.target.value)}
          />
        </div>

        <div className="table-wrapper">
          <table className="driver-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Team</th>
                <th>Country</th>
                <th>Points</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDrivers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No drivers match your filters. Try adjusting your search or filters.
                  </td>
                </tr>
              ) : (
                filteredDrivers.map((driver) => (
                  <tr key={driver.DriverID}>
                    <td>{driver.Name}</td>
                    <td>{driver.Team}</td>
                    <td>{driver.Country}</td>
                    <td>{driver.Points}</td>
                    <td>
                      <span className={`status-pill ${driver.Status === "Active" ? "active" : "inactive"}`}>
                        {driver.Status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button className="icon-btn edit" onClick={() => editDriver(driver)}>
                        ✏️
                      </button>
                      <button className="icon-btn delete" onClick={() => deleteDriver(driver.DriverID)}>
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default App;
