const express = require('express');
const app = express();
const db = require('./db');
app.use(express.json());

//// ___register_------------------
app.post('/register-email', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please provid name,email and password"
        });
    }
    const sql = "INSERT INTO employee2(name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, password], (error, result) => {
        if (error) {
            console.log("error: ", +error);
        }
        else {
            res.status(201).json({
                message: "new employee added successfully",
                id: result.insertID,
                employee2: {
                    name: name,
                    email: email
                }
            });
        }
    });
});
// ////___ login----------------------

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            message: "Please provide email and password"
        });
    }
    const sql = "SELECT * FROM employee2 WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, result) => {
        if (err) {
           // console.log(err);
            return res.status(500).json({ message: "Database error" });
        }

        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "Login successful",
            employee2: result[0]
        });
    });
});
app.listen(3000, () => {
    console.log("server is runing:.......");
});

