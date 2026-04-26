const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory driver storage
let drivers = [
  { DriverID: 1, Name: "Lewis Hamilton", Age: 39, Country: "UK", Team: "Mercedes", CarNumber: 44, Championships: 7, Points: 1084, Wins: 103, Podiums: 189, Status: "Active", DebutYear: 2007 },
  { DriverID: 2, Name: "Max Verstappen", Age: 26, Country: "Netherlands", Team: "Red Bull", CarNumber: 1, Championships: 3, Points: 890, Wins: 56, Podiums: 108, Status: "Active", DebutYear: 2015 }
];

let nextID = 3;

// GET all drivers
app.get("/drivers", async (req, res) => {
    try {
        res.json(drivers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || err });
    }
});

// ADD driver
app.post("/drivers", async (req, res) => {
    const d = req.body;
    try {
        const newDriver = {
            DriverID: nextID++,
            Name: d.Name,
            Age: d.Age,
            Country: d.Country,
            Team: d.Team,
            CarNumber: d.CarNumber,
            Championships: d.Championships,
            Points: d.Points,
            Wins: d.Wins,
            Podiums: d.Podiums,
            Status: d.Status,
            DebutYear: d.DebutYear
        };
        drivers.push(newDriver);
        res.json({ success: true, message: "Driver Added", driver: newDriver });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || err });
    }
});

// UPDATE driver
app.put("/drivers/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const d = req.body;
    try {
        const index = drivers.findIndex(driver => driver.DriverID === id);
        if (index !== -1) {
            drivers[index] = {
                DriverID: id,
                Name: d.Name,
                Age: d.Age,
                Country: d.Country,
                Team: d.Team,
                CarNumber: d.CarNumber,
                Championships: d.Championships,
                Points: d.Points,
                Wins: d.Wins,
                Podiums: d.Podiums,
                Status: d.Status,
                DebutYear: d.DebutYear
            };
            res.json({ success: true, message: "Updated", driver: drivers[index] });
        } else {
            res.status(404).json({ error: "Driver not found" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || err });
    }
});

// DELETE driver
app.delete("/drivers/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const index = drivers.findIndex(driver => driver.DriverID === id);
        if (index !== -1) {
            drivers.splice(index, 1);
            res.json({ success: true, message: "Deleted" });
        } else {
            res.status(404).json({ error: "Driver not found" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || err });
    }
});

// Server start
app.listen(5000, () => console.log("Server running on port 5000"));