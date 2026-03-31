const express = require("express");
const sql = require("mssql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// DB Connection
const config = {
    //user: "YOUR_USERNAME",
    //password: "YOUR_PASSWORD",
    server: "localhost",
    database: "F1DB",
    options: {
        // encrypt: false,
        trustServerCertificate: true
    },
    port: 1433
};

// 🔹 GET all drivers
app.get("/drivers", async (req, res) => {
    try {
        await sql.connect(config);
        const result = await sql.query("SELECT * FROM Drivers");
        res.json(result.recordset);
    } catch (err) {
        res.send(err);
    }
});

// 🔹 ADD driver
app.post("/drivers", async (req, res) => {
    const d = req.body;
    try {
        await sql.connect(config);
        await sql.query(`
            INSERT INTO Drivers 
            (Name, Age, Country, Team, CarNumber, Championships, Points, Wins, Podiums, Status, DebutYear)
            VALUES 
            ('${d.Name}', ${d.Age}, '${d.Country}', '${d.Team}', ${d.CarNumber},
             ${d.Championships}, ${d.Points}, ${d.Wins}, ${d.Podiums}, '${d.Status}', ${d.DebutYear})
        `);
        res.send("Driver Added");
    } catch (err) {
        res.send(err);
    }
});

// 🔹 UPDATE driver
app.put("/drivers/:id", async (req, res) => {
    const id = req.params.id;
    const d = req.body;

    try {
        await sql.connect(config);
        await sql.query(`
            UPDATE Drivers SET
            Name='${d.Name}',
            Age=${d.Age},
            Country='${d.Country}',
            Team='${d.Team}',
            Points=${d.Points}
            WHERE DriverID=${id}
        `);
        res.send("Updated");
    } catch (err) {
        res.send(err);
    }
});

// 🔹 DELETE driver
app.delete("/drivers/:id", async (req, res) => {
    const id = req.params.id;

    try {
        await sql.connect(config);
        await sql.query(`DELETE FROM Drivers WHERE DriverID=${id}`);
        res.send("Deleted");
    } catch (err) {
        res.send(err);
    }
});

// Server start
app.listen(5000, () => console.log("Server running on port 5000"));